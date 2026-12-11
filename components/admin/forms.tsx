"use client";
import { useActionState, type ComponentProps, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { State } from "@/lib/admin/actions";

export function SubmitButton({ children, pending: label = "Saving…", className = "adm-btn primary", ...rest }: { pending?: string } & ComponentProps<"button">) {
  const { pending } = useFormStatus();
  return <button type="submit" className={className} disabled={pending} {...rest}>{pending ? label : children}</button>;
}

/** A form that runs a server action and shows its message under the buttons. */
export function ActionForm({ action, children, className, resetKey }: { action: (prev: State, fd: FormData) => Promise<State>; children: ReactNode; className?: string; resetKey?: string }) {
  const [state, run] = useActionState(action, {} as State);
  // React puts fields back to their default value after an action; the key makes the new value the default
  return (
    <form action={run} className={className} key={resetKey}>
      {children}
      <div aria-live="polite">
        {state.error && <p className="adm-flash error" role="alert">{state.error}</p>}
        {state.ok && <p className="adm-flash ok">{state.ok}</p>}
      </div>
    </form>
  );
}

/** A submit button that asks "are you sure?" first. */
export function ConfirmButton({ message, children, className = "adm-btn danger", ...rest }: { message: string } & ComponentProps<"button">) {
  return (
    <button type="submit" className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }} {...rest}>
      {children}
    </button>
  );
}
