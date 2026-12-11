// Enquiries, applications, settings and the activity log, all kept in the JSON store.
import { readJson, updateJson, newId } from "./store";
import { hiring as defaultHiring } from "@/data/careers";
import { email as siteEmail } from "@/data/site";
import type { Activity, Application, ApplicationStatus, Enquiry, EnquiryStatus, Settings } from "./types";
import { applicationStatuses, enquiryStatuses } from "./types";

const now = () => new Date().toISOString();

// ---------- activity log ----------

export async function log(action: string, target = "") {
  try {
    await updateJson<Activity[]>("activity", () => [], (rows) => {
      rows.unshift({ id: newId(), at: now(), action, target });
      rows.length = Math.min(rows.length, 500);
    });
  } catch {
    // the log must never break the action it describes
  }
}

export const getActivity = () => readJson<Activity[]>("activity", []);

// ---------- enquiries ----------

export const getEnquiries = async () => (await readJson<Enquiry[]>("enquiries", [])).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const getEnquiry = async (id: string) => (await getEnquiries()).find((e) => e.id === id);

export async function addEnquiry(data: Omit<Enquiry, "id" | "createdAt" | "updatedAt" | "status" | "notes">) {
  const record: Enquiry = { ...data, id: newId(), createdAt: now(), updatedAt: now(), status: "new", notes: "" };
  await updateJson<Enquiry[]>("enquiries", () => [], (rows) => { rows.push(record); });
  return record;
}

export async function patchEnquiry(id: string, patch: { status?: EnquiryStatus; notes?: string }) {
  await updateJson<Enquiry[]>("enquiries", () => [], (rows) => {
    const row = rows.find((r) => r.id === id);
    if (!row) return;
    if (patch.status && enquiryStatuses.includes(patch.status)) row.status = patch.status;
    if (typeof patch.notes === "string") row.notes = patch.notes.slice(0, 5000);
    row.updatedAt = now();
  });
}

export async function removeEnquiries(ids: string[]) {
  await updateJson<Enquiry[]>("enquiries", () => [], (rows) => rows.filter((r) => !ids.includes(r.id)));
}

// ---------- applications ----------

export const getApplications = async () => (await readJson<Application[]>("applications", [])).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const getApplication = async (id: string) => (await getApplications()).find((a) => a.id === id);

export async function addApplication(data: Omit<Application, "id" | "createdAt" | "updatedAt" | "status" | "rating" | "notes">) {
  const record: Application = { ...data, id: newId(), createdAt: now(), updatedAt: now(), status: "new", rating: 0, notes: "" };
  await updateJson<Application[]>("applications", () => [], (rows) => { rows.push(record); });
  return record;
}

export async function patchApplication(id: string, patch: { status?: ApplicationStatus; notes?: string; rating?: number }) {
  await updateJson<Application[]>("applications", () => [], (rows) => {
    const row = rows.find((r) => r.id === id);
    if (!row) return;
    if (patch.status && applicationStatuses.includes(patch.status)) row.status = patch.status;
    if (typeof patch.notes === "string") row.notes = patch.notes.slice(0, 5000);
    if (typeof patch.rating === "number") row.rating = Math.max(0, Math.min(5, Math.round(patch.rating)));
    row.updatedAt = now();
  });
}

/** Removes applications and returns the stored resume files that went with them. */
export async function removeApplications(ids: string[]) {
  const gone: string[] = [];
  await updateJson<Application[]>("applications", () => [], (rows) => rows.filter((r) => {
    if (!ids.includes(r.id)) return true;
    if (r.resume) gone.push(r.resume.stored);
    return false;
  }));
  return gone;
}

// ---------- settings ----------

const defaults = (): Settings => ({ hiring: { ...defaultHiring }, notifyEmail: "" });

export async function getSettings(): Promise<Settings> {
  const saved = await readJson<Partial<Settings>>("settings", {});
  const base = defaults();
  return { hiring: { ...base.hiring, ...saved.hiring }, notifyEmail: saved.notifyEmail ?? "" };
}

export async function saveSettings(settings: Settings) {
  await updateJson<Settings>("settings", defaults, () => settings);
}

export const notifyAddress = async () => process.env.APPLY_TO || (await getSettings()).notifyEmail || siteEmail;
