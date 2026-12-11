// Storage for the admin panel: JSON collections plus uploaded files (images, resumes).
//
// Two backends, picked by the environment:
//  - ADMIN_MONGODB_URI set: everything lives in that MongoDB database (use this on Vercel or any serverless host).
//  - otherwise: files in the data folder (ADMIN_DATA_DIR, default .data/). Needs a disk that persists, so it is for local work.
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Db } from "mongodb";

export type FileKind = "media" | "resumes";

const usingMongo = () => Boolean(process.env.ADMIN_MONGODB_URI);
export const dataDir = () => process.env.ADMIN_DATA_DIR || path.join(process.cwd(), ".data");
export const newId = () => randomUUID().replace(/-/g, "").slice(0, 12);

// ---------- MongoDB ----------

const g = globalThis as unknown as { __adminMongo?: Promise<Db>; __adminLocks?: Map<string, Promise<unknown>> };

type Doc = { _id: string; v: number; json: string };
type FileDoc = { _id: string; kind: FileKind; name: string; data: import("mongodb").Binary; contentType: string; size: number; modified: Date };

async function mongo() {
  g.__adminMongo ??= import("mongodb").then(async ({ MongoClient }) => {
    const client = new MongoClient(process.env.ADMIN_MONGODB_URI!, { maxPoolSize: 5, serverSelectionTimeoutMS: 10000 });
    return (await client.connect()).db();
  }).catch((err) => { g.__adminMongo = undefined; throw err; });
  const db = await g.__adminMongo;
  return { data: db.collection<Doc>("admin_data"), files: db.collection<FileDoc>("admin_files") };
}

// ---------- JSON collections ----------

const locks = (g.__adminLocks ??= new Map());

/** Runs jobs on one collection one after another within this server process. */
const serial = <T,>(name: string, job: () => Promise<T>): Promise<T> => {
  const run = (locks.get(name) ?? Promise.resolve()).then(job, job);
  locks.set(name, run.catch(() => undefined));
  return run;
};

const file = (name: string) => path.join(dataDir(), `${name}.json`);
const key = (name: string) => `data/${name}.json`;

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  if (usingMongo()) {
    try {
      const doc = await (await mongo()).data.findOne({ _id: name });
      return doc ? (JSON.parse(doc.json) as T) : fallback;
    } catch (err) {
      if (process.env.NEXT_PHASE === "phase-production-build") return fallback;
      throw err;
    }
  }
  try {
    return JSON.parse(await fs.readFile(file(name), "utf8")) as T;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw err;
  }
}

/** Reads a collection, lets `change` edit it, and saves the result. */
export function updateJson<T>(name: string, fallback: () => T, change: (data: T) => T | void): Promise<T> {
  return serial(name, async () => {
    if (usingMongo()) {
      // optimistic locking: the write only lands if the version is still the one we read
      const { data } = await mongo();
      for (let attempt = 0; attempt < 6; attempt++) {
        const doc = await data.findOne({ _id: name });
        const current = doc ? (JSON.parse(doc.json) as T) : fallback();
        const next = (change(current) as T | undefined) ?? current;
        const json = JSON.stringify(next);
        try {
          if (doc) {
            const res = await data.updateOne({ _id: name, v: doc.v }, { $set: { json, v: doc.v + 1 } });
            if (res.matchedCount === 1) return next;
          } else {
            await data.insertOne({ _id: name, v: 1, json });
            return next;
          }
        } catch (err) {
          if ((err as { code?: number }).code !== 11000) throw err;
        }
        await new Promise((r) => setTimeout(r, 40 * (attempt + 1)));
      }
      throw new Error(`Could not save ${name}: it kept changing. Try again.`);
    }
    const current = await readJson<T>(name, fallback());
    const next = (change(current) as T | undefined) ?? current;
    await fs.mkdir(dataDir(), { recursive: true });
    const tmp = `${file(name)}.${randomUUID()}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(next, null, 2));
    await fs.rename(tmp, file(name));
    return next;
  });
}

/** Every collection stored, for the backup download. */
export async function allCollections(): Promise<Record<string, unknown>> {
  const out: Record<string, unknown> = {};
  if (usingMongo()) {
    for (const d of await (await mongo()).data.find({}).toArray()) out[d._id] = JSON.parse(d.json);
    return out;
  }
  for (const f of await fs.readdir(dataDir()).catch(() => [] as string[])) {
    if (f.endsWith(".json")) out[path.basename(f, ".json")] = await readJson(path.basename(f, ".json"), null);
  }
  return out;
}

// ---------- uploaded files ----------

const fileKey = (kind: FileKind, name: string) => `${kind}/${name}`;
const folder = async (kind: FileKind) => {
  const dir = path.join(dataDir(), kind);
  await fs.mkdir(dir, { recursive: true });
  return dir;
};

export async function putFile(kind: FileKind, name: string, data: Buffer, contentType = "application/octet-stream") {
  if (usingMongo()) {
    const { Binary } = await import("mongodb");
    await (await mongo()).files.replaceOne(
      { _id: fileKey(kind, name) },
      { kind, name, data: new Binary(data), contentType, size: data.length, modified: new Date() },
      { upsert: true },
    );
    return;
  }
  await fs.writeFile(path.join(await folder(kind), name), data);
}

export async function getFile(kind: FileKind, name: string): Promise<Buffer | null> {
  if (usingMongo()) {
    const doc = await (await mongo()).files.findOne({ _id: fileKey(kind, name) });
    return doc ? Buffer.from(doc.data.buffer) : null;
  }
  try {
    return await fs.readFile(path.join(await folder(kind), name));
  } catch {
    return null;
  }
}

export async function removeFile(kind: FileKind, name: string) {
  if (usingMongo()) {
    await (await mongo()).files.deleteOne({ _id: fileKey(kind, name) });
    return;
  }
  await fs.rm(path.join(await folder(kind), name), { force: true });
}

export async function listFiles(kind: FileKind): Promise<{ name: string; size: number; modified: string }[]> {
  if (usingMongo()) {
    const docs = await (await mongo()).files.find({ kind }, { projection: { name: 1, size: 1, modified: 1 } }).toArray();
    return docs.map((d) => ({ name: d.name, size: d.size, modified: d.modified.toISOString() }));
  }
  const dir = await folder(kind);
  return Promise.all((await fs.readdir(dir)).map(async (name) => {
    const stat = await fs.stat(path.join(dir, name));
    return { name, size: stat.size, modified: stat.mtime.toISOString() };
  }));
}

/** True when the storage can be written to. Shown on the dashboard and settings. */
export async function storageReady(): Promise<{ ok: boolean; where: string; error?: string }> {
  if (usingMongo()) {
    const where = "MongoDB database";
    try {
      const { data } = await mongo();
      const id = `probe-${randomUUID()}`;
      await data.insertOne({ _id: id, v: 0, json: "ok" });
      await data.deleteOne({ _id: id });
      return { ok: true, where };
    } catch (err) {
      return { ok: false, where, error: (err as Error).message };
    }
  }
  const dir = dataDir();
  try {
    await fs.mkdir(dir, { recursive: true });
    const probe = path.join(dir, `.probe-${randomUUID()}`);
    await fs.writeFile(probe, "ok");
    await fs.rm(probe);
    return { ok: true, where: `folder ${dir}` };
  } catch (err) {
    return { ok: false, where: `folder ${dir}`, error: (err as Error).message };
  }
}
