"use client";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { email, mailto, phone } from "@/data/site";
import { serviceArt } from "@/data/services";
import { sendEnquiry } from "@/lib/send-enquiry";
import { useCatalog } from "@/lib/content/CatalogContext";

/**
 * Enquiry form; the side panel takes the colour of the picked service. It posts to /api/enquiry,
 * which saves it for the admin panel. If that fails, it opens the visitor's email app instead.
 */
export function EnquiryForm({ service }: { service: string }) {
  const { services } = useCatalog();
  const [slug, setSlug] = useState(service);
  const color = serviceArt[services.findIndex((s) => s.slug === slug) % serviceArt.length][1];
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const body = [`Name: ${get("name")}`, `Email: ${get("email")}`, get("phone") && `Phone: ${get("phone")}`, `Service: ${get("service")}`, "", get("message")]
      .filter((line) => line !== "")
      .join("\n");
    setState("sending");
    setError("");
    const result = await sendEnquiry({ kind: "contact", name: get("name"), email: get("email"), phone: get("phone"), service: get("service"), message: get("message"), website: get("website") });
    if (result.ok) { setState("sent"); form.reset(); return; }
    setState("idle");
    if (result.error) return setError(result.error);
    setMessage(body);
    setCopied(false);
    window.location.href = `${mailto(`${get("service")} enquiry`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section enquiry" id="enquire">
      <Reveal className="enquiry-box" y={90}>
        <div className="enquiry-side" style={{ background: color }}>
          <h2>Tell us what<br />you need</h2>
          <p>A few lines are enough. We will ask the rest.</p>
          <ul>
            <li><a href={mailto("New project")}>{email}</a></li>
            <li><a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>
          </ul>
        </div>

        <form className="enquiry-form" onSubmit={send}>
          <fieldset className="wide enquiry-picks">
            <legend>What do you need?</legend>
            {services.map((s) => (
              <label key={s.slug}>
                <input type="radio" name="service" value={s.name} checked={s.slug === slug} onChange={() => setSlug(s.slug)} />
                <span>{s.name}</span>
              </label>
            ))}
          </fieldset>
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="wide">
            <span>Phone <small>optional</small></span>
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className="wide">
            About your project
            <textarea name="message" rows={5} required />
          </label>
          {/* bots fill this in; people never see it */}
          <label className="apply-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="wide enquiry-send">
            <button type="submit" className="btn dark" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send enquiry"}</button>
            <span>We reply by email, usually within a working day.</span>
          </div>
          {state === "sent" && <p className="wide enquiry-note" role="status">Thank you. We have your message and will reply soon.</p>}
          {error && <p className="wide enquiry-note apply-error" role="alert">{error}</p>}
          {message && (
            <p className="wide enquiry-note" role="status">
              Press send in your email app to finish. Nothing opened?{" "}
              <button type="button" onClick={() => navigator.clipboard.writeText(message).then(() => setCopied(true))}>
                {copied ? "Copied" : "Copy the message"}
              </button>{" "}
              and email it to {email}.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
