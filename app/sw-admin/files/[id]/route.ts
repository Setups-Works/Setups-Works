// Downloads a resume that an applicant uploaded. Only for signed-in admins.
import { isAdmin, unauthorized } from "@/lib/admin/auth";
import { readResume } from "@/lib/admin/media";
import { getApplication } from "@/lib/admin/records";

export const runtime = "nodejs";

export async function GET(_request: Request, { params }: RouteContext<"/sw-admin/files/[id]">) {
  if (!(await isAdmin())) return unauthorized();
  const { id } = await params;
  const application = await getApplication(id);
  const data = application?.resume ? await readResume(application.resume.stored) : null;
  if (!application?.resume || !data) return new Response("Not found", { status: 404 });
  {
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": application.resume.name.toLowerCase().endsWith(".pdf") ? "application/pdf" : "application/octet-stream",
        "Content-Disposition": `attachment; filename="${application.resume.name.replace(/"/g, "")}"`,
        "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store",
      },
    });
  }
}
