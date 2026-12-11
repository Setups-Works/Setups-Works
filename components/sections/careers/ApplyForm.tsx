"use client";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { terms } from "@/data/careers";
import { useCatalog } from "@/lib/content/CatalogContext";
import { email, mailto, phone } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

/**
 * Internship application. It posts to /api/apply, which emails every answer (and the resume) to us.
 * If email sending is not set up on the server, it falls back to the visitor's own email app.
 */
export function ApplyFields({ role, open = true }: { role?: string; open?: boolean }) {
  const { roles } = useCatalog();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  if (!open) {
    return (
      <div className="enquiry-form apply-done" role="status">
        <h3>Applications are closed for now</h3>
        <p>We are not taking internship applications at the moment. Please check back soon, or write to <a href={mailto("Internship")}>{email}</a>.</p>
      </div>
    );
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/apply", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("sent"); form.reset(); return; }
      if (json.error === "not_configured") {
        const get = (k: string) => String(data.get(k) ?? "").trim();
        const title = roles.find((r) => r.slug === get("role"))?.title ?? "Internship";
        const body = [["Role", title], ["Name", get("name")], ["Email", get("email")], ["Phone", get("phone")], ["City", get("city")], ["College", get("college")], ["Qualification", get("qualification")], ["Skills", get("skills")], ["Links", get("links")], ["Resume link", get("resumeLink")], ["Can start from", get("start")], ["", ""], ["Why I want to join", get("why")]]
          .filter(([k, v]) => k === "" || v).map(([k, v]) => (k ? `${k}: ${v}` : "")).join("\n");
        window.location.href = `${mailto(`Internship application: ${title}`)}&body=${encodeURIComponent(body)}`;
        setStatus("fallback");
        return;
      }
      setError(json.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  return (
    <>
        {status === "sent" ? (
        <div className="enquiry-form apply-done" role="status">
          <h3>Application received</h3>
          <p>Thank you. We have your application and will contact you by email or phone if it is a fit.</p>
          <button type="button" className="btn dark" onClick={() => setStatus("idle")}>Send another</button>
        </div>
      ) : (
        <form className="enquiry-form" onSubmit={submit}>
          <label className="wide">
            Role you are applying for
            <select name="role" defaultValue={role ?? roles[0]?.slug} required>
              {roles.map((r) => <option key={r.slug} value={r.slug}>{r.title}</option>)}
            </select>
          </label>
          <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
          <label>City<input name="city" autoComplete="address-level2" maxLength={120} /></label>
          <label>College or company<input name="college" maxLength={200} /></label>
          <label>Qualification and year<input name="qualification" placeholder="B.E. Computer Science, final year" maxLength={200} /></label>
          <label className="wide">Skills you have<input name="skills" placeholder="React JS, Spring Boot, Canva..." maxLength={1000} /></label>
          <label className="wide">Portfolio, GitHub or LinkedIn<input name="links" type="text" placeholder="Links to your work" maxLength={500} /></label>
          <label>Resume link <small>optional</small><input name="resumeLink" type="url" placeholder="https://" maxLength={500} /></label>
          <label>Or upload resume <small>PDF or Word, up to 4 MB</small><input name="resume" type="file" accept=".pdf,.doc,.docx" /></label>
          <label className="wide">When can you start?<input name="start" placeholder="Date or 'immediately'" maxLength={120} /></label>
          <label className="wide">Why do you want to join us?<textarea name="why" rows={5} required maxLength={3000} /></label>
          {/* bots fill this in; people never see it */}
          <label className="apply-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label className="wide apply-agree">
            <input type="checkbox" name="agree" value="yes" required />
            <span>I understand this is a {terms.duration} {terms.pay.toLowerCase()} internship.</span>
          </label>
          <div className="wide enquiry-send">
            <button type="submit" className="btn dark" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Submit application"}</button>
            <span>Your details go only to the Setups Works team.</span>
          </div>
          {status === "error" && <p className="wide enquiry-note apply-error" role="alert">{error}</p>}
          {status === "fallback" && <p className="wide enquiry-note" role="status">Press send in your email app to finish your application to {email}.</p>}
        </form>
      )}
    </>
  );
}

/** The application as its own section: a coloured side panel and the form. */
export function ApplyForm({ role, open = true }: { role?: string; open?: boolean }) {
  return (
    <section className="section" id="apply">
      <Reveal className="enquiry-box apply-form-box" y={90}>
        <div className="enquiry-side" style={{ background: "#c2440c" }}>
          <h2>Apply for<br />an internship</h2>
          <p>{terms.duration}, {terms.pay.toLowerCase()}, on {terms.workingOn}. Tell us about yourself and we will get back to you.</p>
          <ul>
            <li><a href={mailto("Internship application")}>{email}</a></li>
            <li><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>
          </ul>
        </div>
        <ApplyFields role={role} open={open} />
      </Reveal>
    </section>
  );
}
