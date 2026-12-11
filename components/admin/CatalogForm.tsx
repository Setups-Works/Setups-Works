"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { slugify } from "@/lib/content/slug";
import { fromForm, toText, type Field, type Schema } from "@/lib/admin/schemas";
import type { State } from "@/lib/admin/actions";
import type { Kind } from "@/lib/content/catalog";
import { ActionForm, SubmitButton } from "./forms";

function Input({ field, value, onChange, images, icons }: { field: Field; value: string; onChange: (v: string) => void; images: string[]; icons: string[] }) {
  const name = field.key;
  if (field.type === "textarea") return <textarea name={name} rows={4} value={value} onChange={(e) => onChange(e.target.value)} required={field.required} />;
  if (field.type === "lines" || field.type === "pairs") return <textarea name={name} rows={Math.max(3, value.split("\n").length + 1)} value={value} onChange={(e) => onChange(e.target.value)} className="adm-code" spellCheck={false} />;
  if (field.type === "icon") return <select name={name} value={value} onChange={(e) => onChange(e.target.value)}>{icons.map((i) => <option key={i}>{i}</option>)}</select>;
  if (field.type === "number") return <input type="number" name={name} value={value} onChange={(e) => onChange(e.target.value)} min={0} max={20} />;
  if (field.type === "color") {
    return (
      <div className="adm-colour">
        <input type="color" aria-label={`${field.label} picker`} value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#cccccc"} onChange={(e) => onChange(e.target.value)} />
        <input name={name} value={value} onChange={(e) => onChange(e.target.value)} maxLength={20} placeholder="#e3f0ff" />
      </div>
    );
  }
  if (field.type === "image") {
    return (
      <div className="adm-imgfield">
        {value && /* eslint-disable-next-line @next/next/no-img-element */ <img src={value} alt="" />}
        <div>
          <input name={name} value={value} onChange={(e) => onChange(e.target.value)} placeholder="/products/logo.png" />
          {images.length > 0 && (
            <select aria-label="Pick an uploaded image" value="" onChange={(e) => e.target.value && onChange(`/media/${e.target.value}`)}>
              <option value="">Use an uploaded image…</option>
              {images.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          )}
        </div>
      </div>
    );
  }
  return <input name={name} value={value} onChange={(e) => onChange(e.target.value)} required={field.required} />;
}

const WIDTHS = { desktop: 1380, mobile: 390 } as const;

/** The real page in a frame, redrawn as you type. Desktop is shown at full width, scaled to fit. */
function Preview({ kind, record }: { kind: Kind; record: Record<string, unknown> }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<keyof typeof WIDTHS>("desktop");
  const [size, setSize] = useState({ w: 600, h: 700 });
  const ready = useRef(false);
  const latest = useRef({ kind, record });
  latest.current = { kind, record };

  const send = () => frame.current?.contentWindow?.postMessage({ type: "draft", ...latest.current }, location.origin);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.type === "ready") { ready.current = true; send(); } };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const key = JSON.stringify(record);
  useEffect(() => {
    if (!ready.current) return;
    const t = setTimeout(send, 120);
    return () => clearTimeout(t);
  }, [key, kind]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const width = WIDTHS[mode];
  const scale = Math.min(1, size.w / width);
  return (
    <section className="adm-preview-pane" aria-label="Live preview">
      <div className="adm-preview-bar">
        <b>Live preview</b>
        <div className="adm-seg" role="tablist">
          <button type="button" role="tab" aria-selected={mode === "desktop"} onClick={() => setMode("desktop")}>Desktop</button>
          <button type="button" role="tab" aria-selected={mode === "mobile"} onClick={() => setMode("mobile")}>Mobile</button>
        </div>
      </div>
      <div className="adm-preview-box" ref={box}>
        <iframe
          ref={frame} src="/sw-preview" title="Page preview"
          style={{ width, height: size.h / scale, transform: `scale(${scale})`, left: Math.max(0, (size.w - width * scale) / 2) }}
          onLoad={() => { ready.current = true; send(); }}
        />
      </div>
    </section>
  );
}

type Props = {
  kind: Kind; schema: Schema; record: Record<string, unknown>; slug: string; isNew: boolean; preview: boolean;
  action: (prev: State, fd: FormData) => Promise<State>; images: string[]; icons: string[];
};

export function CatalogForm({ kind, schema, record, slug, isNew, preview, action, images, icons }: Props) {
  const [address, setAddress] = useState(slug);
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(schema.fields.map((f) => [f.key, toText(f, record)])));
  const set = (key: string) => (v: string) => setValues((x) => ({ ...x, [key]: v }));

  // the entry as it would be saved right now, even while required fields are still empty
  const draft = useMemo(() => {
    const { record: built } = fromForm(kind, record, (k) => values[k] ?? "", false);
    built.slug = address || slugify(String(values.name ?? "")) || "preview";
    return built;
  }, [kind, record, values, address]);

  const form = (
    <ActionForm action={action} className="adm-form adm-card adm-catalog">
      <label className="adm-field">
        <span>Web address</span>
        <div className="adm-prefix"><i>{schema.live}</i><input name="slug" value={address} onChange={(e) => setAddress(slugify(e.target.value))} required={!isNew} placeholder={isNew ? "made from the name if left empty" : undefined} /></div>
        {!isNew && address !== slug && <small className="adm-warn">The old address will stop working.</small>}
      </label>
      {schema.fields.map((f) => (
        <label className="adm-field" key={f.key}>
          <span>{f.label}{!f.required && f.type !== "icon" && f.type !== "color" ? <small>optional</small> : null}</span>
          <Input field={f} value={values[f.key] ?? ""} onChange={set(f.key)} images={images} icons={icons} />
          {f.hint && <small>{f.hint}</small>}
        </label>
      ))}
      <SubmitButton>{isNew ? `Add ${schema.singular}` : "Save changes"}</SubmitButton>
    </ActionForm>
  );

  if (!preview) return form;
  return (
    <div className="adm-split">
      <div className="adm-split-form">{form}</div>
      <Preview kind={kind} record={draft} />
    </div>
  );
}
