"use client";
import { useActionState, useState } from "react";
import { loginAction, type State } from "@/lib/admin/actions";
import { SubmitButton } from "./forms";

export function LoginForm({ next, showEmail }: { next: string; showEmail: boolean }) {
  const [state, run] = useActionState(loginAction, {} as State);
  // React empties the form after a failed try; keep the email so only the password is retyped
  const [email, setEmail] = useState("");
  return (
    <form action={run} className="adm-form">
      <input type="hidden" name="next" value={next} />
      {showEmail && (
        <label className="adm-field">
          <span>Email</span>
          <input type="email" name="email" autoComplete="username" autoFocus required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      )}
      <label className="adm-field">
        <span>Password</span>
        <input type="password" name="password" autoComplete="current-password" autoFocus={!showEmail} required />
      </label>
      {state.error && <p className="adm-flash error" role="alert">{state.error}</p>}
      <SubmitButton pending="Signing in…" className="adm-btn primary wide">Sign in</SubmitButton>
    </form>
  );
}
