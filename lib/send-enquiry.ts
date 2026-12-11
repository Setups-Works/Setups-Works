// Sends a form to /api/enquiry. Resolves true once we have saved it; false means the caller should
// fall back to the visitor's email app (no server, no storage, or a network problem).
export async function sendEnquiry(fields: Record<string, string>): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, page: location.pathname }),
    });
    if (res.ok) return { ok: true };
    const json = await res.json().catch(() => ({}));
    // a real answer from the server, such as a rate limit, is shown as it is
    return { ok: false, error: json.error && json.error !== "not_configured" ? String(json.error) : undefined };
  } catch {
    return { ok: false };
  }
}
