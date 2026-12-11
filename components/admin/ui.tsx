// Small server-side pieces shared by the admin pages.
import Link from "next/link";
import type { ReactNode } from "react";

export const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
export const day = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export function ago(iso: string) {
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 14) return `${Math.floor(s / 86400)} d ago`;
  return day(iso);
}

export function PageHead({ title, sub, children }: { title: string; sub?: ReactNode; children?: ReactNode }) {
  return (
    <header className="adm-head">
      <div><h1>{title}</h1>{sub && <p className="adm-muted">{sub}</p>}</div>
      {children && <div className="adm-head-actions">{children}</div>}
    </header>
  );
}

export const Pill = ({ value }: { value: string }) => <span className={`adm-pill ${value}`}>{value}</span>;

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="adm-empty"><b>{title}</b>{children && <p>{children}</p>}</div>;
}

/** Filter tabs that work through the address, so they need no script. */
export function Tabs({ base, current, options, param = "status" }: { base: string; current: string; options: { value: string; label: string; count?: number }[]; param?: string }) {
  return (
    <div className="adm-tabs" role="tablist">
      {options.map((o) => (
        <Link key={o.value} role="tab" aria-selected={current === o.value} href={o.value ? `${base}?${param}=${o.value}` : base}>
          {o.label}{o.count !== undefined && <b>{o.count}</b>}
        </Link>
      ))}
    </div>
  );
}

export const Stars = ({ n }: { n: number }) => (n ? <span className="adm-stars" aria-label={`${n} of 5`}>{"★".repeat(n)}<i>{"★".repeat(5 - n)}</i></span> : <span className="adm-muted">–</span>);

export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="adm-kv"><dt>{label}</dt><dd>{children || <span className="adm-muted">–</span>}</dd></div>
);
