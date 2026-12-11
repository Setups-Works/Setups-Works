"use server";
// Everything the admin panel can change. Each action checks the session first.
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin, signIn, signOut } from "./auth";
import { deleteImage, deleteResume, saveImage } from "./media";
import { log, patchApplication, patchEnquiry, removeApplications, removeEnquiries, saveSettings } from "./records";
import { applicationStatuses, enquiryStatuses, type ApplicationStatus, type EnquiryStatus } from "./types";
import { deletePost, resetPost, savePost, slugify, type PostStatus } from "@/lib/content/blog";
import { getEntry, removeEntry, resetEntry, saveEntry, kinds, type Kind } from "@/lib/content/catalog";
import { fromForm, schemas } from "./schemas";

export type State = { ok?: string; error?: string };

const text = (fd: FormData, key: string, max = 20000) => String(fd.get(key) ?? "").trim().slice(0, max);
const ids = (fd: FormData) => fd.getAll("id").map(String).filter(Boolean);

/** Everything the public site builds from admin content. */
function revalidateSite() {
  revalidatePath("/", "layout");
  for (const path of ["/sitemap.xml", "/blog/feed.xml", "/llms.txt"]) revalidatePath(path);
}

// ---------- sign in and out ----------

export async function loginAction(_prev: State, fd: FormData): Promise<State> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const result = await signIn(ip, String(fd.get("email") ?? ""), String(fd.get("password") ?? ""));
  if (!result.ok) return { error: result.error };
  await log("Signed in");
  const next = text(fd, "next", 200);
  redirect(next.startsWith("/sw-admin") && !next.startsWith("//") ? next : "/sw-admin");
}

export async function logoutAction() {
  await requireAdmin();
  await log("Signed out");
  await signOut();
  redirect("/sw-admin/login");
}

// ---------- enquiries ----------

export async function updateEnquiry(id: string, _prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  const status = text(fd, "status") as EnquiryStatus;
  if (!enquiryStatuses.includes(status)) return { error: "Pick a valid status." };
  await patchEnquiry(id, { status, notes: text(fd, "notes", 5000) });
  await log(`Updated enquiry (${status})`, id);
  revalidatePath("/sw-admin", "layout");
  return { ok: "Saved" };
}

export async function bulkEnquiries(fd: FormData) {
  await requireAdmin();
  const selected = ids(fd);
  const status = text(fd, "bulkStatus") as EnquiryStatus;
  if (!selected.length) return;
  if (fd.get("intent") === "delete") {
    await removeEnquiries(selected);
    await log(`Deleted ${selected.length} enquir${selected.length === 1 ? "y" : "ies"}`);
  } else if (enquiryStatuses.includes(status)) {
    for (const id of selected) await patchEnquiry(id, { status });
    await log(`Marked ${selected.length} enquir${selected.length === 1 ? "y" : "ies"} ${status}`);
  }
  revalidatePath("/sw-admin", "layout");
}

export async function deleteEnquiry(id: string) {
  await requireAdmin();
  await removeEnquiries([id]);
  await log("Deleted an enquiry", id);
  revalidatePath("/sw-admin", "layout");
  redirect("/sw-admin/enquiries");
}

// ---------- applications ----------

export async function updateApplication(id: string, _prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  const status = text(fd, "status") as ApplicationStatus;
  if (!applicationStatuses.includes(status)) return { error: "Pick a valid status." };
  await patchApplication(id, { status, notes: text(fd, "notes", 5000), rating: Number(fd.get("rating")) || 0 });
  await log(`Updated application (${status})`, id);
  revalidatePath("/sw-admin", "layout");
  return { ok: "Saved" };
}

async function dropResumes(stored: string[]) {
  for (const name of stored) await deleteResume(name);
}

export async function bulkApplications(fd: FormData) {
  await requireAdmin();
  const selected = ids(fd);
  const status = text(fd, "bulkStatus") as ApplicationStatus;
  if (!selected.length) return;
  if (fd.get("intent") === "delete") {
    await dropResumes(await removeApplications(selected));
    await log(`Deleted ${selected.length} application${selected.length === 1 ? "" : "s"}`);
  } else if (applicationStatuses.includes(status)) {
    for (const id of selected) await patchApplication(id, { status });
    await log(`Marked ${selected.length} application${selected.length === 1 ? "" : "s"} ${status}`);
  }
  revalidatePath("/sw-admin", "layout");
}

export async function deleteApplication(id: string) {
  await requireAdmin();
  await dropResumes(await removeApplications([id]));
  await log("Deleted an application", id);
  revalidatePath("/sw-admin", "layout");
  redirect("/sw-admin/applications");
}

// ---------- blog ----------

export async function savePostAction(originalSlug: string, _prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  const intent = text(fd, "intent");
  const result = await savePost(originalSlug, {
    title: text(fd, "title", 200),
    slug: text(fd, "slug", 100),
    excerpt: text(fd, "excerpt", 500),
    category: text(fd, "category", 40),
    tags: text(fd, "tags", 300).split(","),
    publishedAt: text(fd, "publishedAt", 40) || new Date().toISOString(),
    seoTitle: text(fd, "seoTitle", 120),
    seoDescription: text(fd, "seoDescription", 300),
    content: text(fd, "content", 200000),
    status: (intent === "draft" ? "draft" : "published") as PostStatus,
  });
  if (!result.ok) return { error: result.error };
  await log(intent === "draft" ? "Saved a draft" : "Published an article", result.slug);
  revalidateSite();
  redirect(`/sw-admin/blog/${result.slug}?saved=${intent === "draft" ? "draft" : "published"}`);
}

export async function deletePostAction(slug: string) {
  await requireAdmin();
  await deletePost(slug);
  await log("Deleted an article", slug);
  revalidateSite();
  redirect("/sw-admin/blog");
}

export async function resetPostAction(slug: string) {
  await requireAdmin();
  await resetPost(slug);
  await log("Restored an article to its original text", slug);
  revalidateSite();
  redirect(`/sw-admin/blog/${slug}`);
}

// ---------- products, apps, services and projects ----------

export async function saveEntryAction(kind: Kind, originalSlug: string, _prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  if (!kinds.includes(kind)) return { error: "Unknown kind." };
  const existing = originalSlug ? await getEntry(kind, originalSlug) : undefined;
  if (originalSlug && !existing) return { error: "That entry no longer exists." };
  const { record, error } = fromForm(kind, (existing?.item ?? schemas[kind].blank) as Record<string, unknown>, (key) => String(fd.get(key) ?? ""));
  if (error) return { error };
  const slug = slugify(text(fd, "slug", 80) || String(record.name ?? record.title ?? ""));
  if (!slug) return { error: "Add a web address (slug) made of letters or numbers." };
  record.slug = slug;
  const result = await saveEntry(kind, originalSlug, record as { slug: string });
  if (!result.ok) return { error: result.error };
  await log(`${originalSlug ? "Saved" : "Added"} ${schemas[kind].singular}`, slug);
  revalidateSite();
  redirect(`${schemas[kind].base}/${slug}?saved=1`);
}

export async function deleteEntryAction(kind: Kind, slug: string) {
  await requireAdmin();
  if (!kinds.includes(kind)) return;
  await removeEntry(kind, slug);
  await log(`Deleted ${schemas[kind].singular}`, slug);
  revalidateSite();
  redirect(schemas[kind].base);
}

export async function resetEntryAction(kind: Kind, slug: string) {
  await requireAdmin();
  if (!kinds.includes(kind)) return;
  await resetEntry(kind, slug);
  await log(`Restored ${schemas[kind].singular} to its original`, slug);
  revalidateSite();
  redirect(`${schemas[kind].base}/${slug}`);
}

// ---------- media ----------

export async function uploadMedia(_prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return { error: "Choose at least one image." };
  const errors: string[] = [];
  let saved = 0;
  for (const file of files.slice(0, 20)) {
    const result = await saveImage(file);
    if (result.ok) saved++;
    else errors.push(result.error);
  }
  if (saved) await log(`Uploaded ${saved} image${saved === 1 ? "" : "s"}`);
  revalidatePath("/sw-admin/media");
  return errors.length ? { error: errors.join(" "), ok: saved ? `${saved} uploaded` : undefined } : { ok: `${saved} uploaded` };
}

export async function deleteMedia(name: string) {
  await requireAdmin();
  await deleteImage(name);
  await log("Deleted an image", name);
  revalidatePath("/sw-admin/media");
}

// ---------- settings ----------

export async function saveSettingsAction(_prev: State, fd: FormData): Promise<State> {
  await requireAdmin();
  const notifyEmail = text(fd, "notifyEmail", 160);
  if (notifyEmail && !/^\S+@\S+\.\S+$/.test(notifyEmail)) return { error: "That notification email is not valid." };
  await saveSettings({
    notifyEmail,
    hiring: { internshipsOpen: fd.get("internshipsOpen") === "on", jobsOpen: fd.get("jobsOpen") === "on", jobsNote: text(fd, "jobsNote", 400) },
  });
  await log("Changed settings");
  revalidateSite();
  return { ok: "Settings saved" };
}
