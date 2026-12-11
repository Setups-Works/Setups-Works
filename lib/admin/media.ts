// Uploaded images and applicant resumes, kept through the storage layer and served from /media/<name>.
import path from "node:path";
import { getFile, listFiles, newId, putFile, removeFile } from "./store";
import type { MediaFile } from "./types";

// SVG is left out on purpose: served from our own address it could run scripts.
export const imageTypes: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".avif": "image/avif" };
export const MAX_IMAGE = 4 * 1024 * 1024; // keeps the upload under the host's request size limit

export const safeName = (name: string) => /^[\w][\w.\-]{0,120}$/.test(name) && !name.includes("..");
const typeOf = (name: string) => imageTypes[path.extname(name).toLowerCase()];

export async function listMedia(): Promise<MediaFile[]> {
  const rows = (await listFiles("media")).filter((f) => typeOf(f.name)).map((f) => ({ name: f.name, size: f.size, type: typeOf(f.name), uploadedAt: f.modified }));
  return rows.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
}

export async function saveImage(file: File): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  const ext = path.extname(file.name).toLowerCase();
  if (!imageTypes[ext]) return { ok: false, error: `${file.name}: use a PNG, JPG, WebP, GIF or AVIF image.` };
  if (file.size > MAX_IMAGE) return { ok: false, error: `${file.name} is larger than 4 MB.` };
  const base = path.basename(file.name, ext).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "image";
  const name = `${base}-${newId().slice(0, 6)}${ext}`;
  await putFile("media", name, Buffer.from(await file.arrayBuffer()), imageTypes[ext]);
  return { ok: true, name };
}

export async function readImage(name: string) {
  if (!safeName(name) || !typeOf(name)) return null;
  const data = await getFile("media", name);
  return data ? { data, type: typeOf(name) } : null;
}

export async function deleteImage(name: string) {
  if (safeName(name)) await removeFile("media", name);
}

export const readResume = async (stored: string) => (safeName(stored) ? getFile("resumes", stored) : null);
export const deleteResume = async (stored: string) => { if (safeName(stored)) await removeFile("resumes", stored); };
