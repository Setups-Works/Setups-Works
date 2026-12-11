"use client";
import { useState, type FormEvent } from "react";
import { email, mailto } from "@/data/site";
import { sendEnquiry } from "@/lib/send-enquiry";
import { useCatalog } from "@/lib/content/CatalogContext";

const budgets = ["Not sure yet", "Under ₹50k", "₹50k – ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+"];
export const unsure = "Not sure yet";

/**
 * A quotation in two steps, or a general question in one. It posts to /api/enquiry, which saves it
 * for the admin panel. If that fails, it opens the visitor's email app instead.
 */
export function ProjectForm({ service, onService }: { service: string; onService: (name: string) => void }) {
  const { services } = useCatalog();
  const needs = [unsure, ...services.map((s) => s.name)];
  const [quote, setQuote] = useState(true);
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const picking = quote && step === 1;

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // the first step's button only moves on
    if (picking) return setStep(2);
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const field = (label: string, key: string) => get(key) && `${label}: ${get(key)}`;
    const body = [
      field("Name", "name"), field("Email", "email"), field("Phone", "phone"),
      quote && field("Company", "company"), quote && field("Service", "service"), quote && field("Budget", "budget"),
      get("message") && `\n${get("message")}`,
    ].filter(Boolean).join("\n");
    setState("sending");
    setError("");
    const result = await sendEnquiry({
      kind: quote ? "quote" : "general", name: get("name"), email: get("email"), phone: get("phone"), company: get("company"),
      service: quote ? get("service") : "", budget: quote ? get("budget") : "", message: get("message"), website: get("website"),
    });
    if (result.ok) { setState("sent"); form.reset(); setStep(1); return; }
    setState("idle");
    if (result.error) return setError(result.error);
    setMessage(body);
    setCopied(false);
    const subject = quote ? `Quotation request: ${get("service")}` : `Enquiry from ${get("name")}`;
    window.location.href = `${mailto(subject)}&body=${encodeURIComponent(body)}`;
  };

  const choose = (isQuote: boolean) => {
    setQuote(isQuote);
    setStep(1);
    setMessage(null);
    setState("idle");
    setError("");
  };

  return (
    <div className="start-card" id="enquire">
      <div className="start-tabs" role="group" aria-label="Kind of enquiry">
        <button type="button" aria-pressed={quote} onClick={() => choose(true)}>Get a quotation</button>
        <button type="button" aria-pressed={!quote} onClick={() => choose(false)}>General enquiry</button>
      </div>

      <form className="enquiry-form" onSubmit={send}>
        {quote && (
          <p className="wide start-progress">
            <i className="on" /><i className={step === 2 ? "on" : undefined} />
            <span>Step {step} of 2: {step === 1 ? "the project" : "about you"}</span>
          </p>
        )}

        {quote && (
          <div className="wide start-step" hidden={!picking}>
            <fieldset className="wide enquiry-picks">
              <legend>What do you need?</legend>
              {needs.map((name) => (
                <label key={name}><input type="radio" name="service" value={name} checked={name === service} onChange={() => onService(name)} /><span>{name}</span></label>
              ))}
            </fieldset>
            <fieldset className="wide enquiry-picks">
              <legend>Budget</legend>
              {budgets.map((b, i) => (
                <label key={b}><input type="radio" name="budget" value={b} defaultChecked={i === 0} /><span>{b}</span></label>
              ))}
            </fieldset>
          </div>
        )}

        {/* bots fill this in; people never see it */}
        <label className="apply-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="wide start-step" hidden={picking}>
          <label>
            Your name
            <input name="name" autoComplete="name" required={!picking} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required={!picking} />
          </label>
          <label className={quote ? undefined : "wide"}>
            <span>Phone {!quote && <small>optional</small>}</span>
            <input name="phone" type="tel" autoComplete="tel" required={!picking && quote} />
          </label>
          {quote && (
            <label>
              <span>Company <small>optional</small></span>
              <input name="company" autoComplete="organization" />
            </label>
          )}
          <label className="wide">
            {quote ? "About your project" : "Your message"}
            <textarea name="message" rows={4} required={!picking} />
          </label>
        </div>

        <div className="wide enquiry-send">
          {quote && step === 2 && <button type="button" className="btn start-back" onClick={() => setStep(1)}>Back</button>}
          <button type="submit" className="btn dark" disabled={state === "sending"}>{state === "sending" ? "Sending..." : !quote ? "Send enquiry" : picking ? "Next: about you" : "Ask for a quotation"}</button>
          {!picking && <span>We reply by email, usually within a working day.</span>}
        </div>
        {state === "sent" && <p className="wide enquiry-note" role="status">Thank you. We have your {quote ? "request" : "message"} and will reply soon.</p>}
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
    </div>
  );
}
