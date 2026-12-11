"use client";
import { useState } from "react";
import { deleteMedia } from "@/lib/admin/actions";
import type { MediaFile } from "@/lib/admin/types";

const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export function MediaGrid({ files }: { files: MediaFile[] }) {
  const [copied, setCopied] = useState("");
  const copy = async (name: string) => {
    await navigator.clipboard.writeText(`${location.origin}/media/${name}`);
    setCopied(name);
    setTimeout(() => setCopied(""), 1500);
  };
  return (
    <ul className="adm-media">
      {files.map((f) => (
        <li key={f.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <a href={`/media/${f.name}`} target="_blank" rel="noreferrer"><img src={`/media/${f.name}`} alt="" loading="lazy" /></a>
          <div>
            <b title={f.name}>{f.name}</b>
            <small>{size(f.size)}</small>
            <div className="adm-actions">
              <button type="button" className="adm-btn sm" onClick={() => copy(f.name)}>{copied === f.name ? "Copied" : "Copy link"}</button>
              <button type="button" className="adm-btn sm danger" onClick={async () => { if (confirm(`Delete ${f.name}? Articles using it will show a broken image.`)) await deleteMedia(f.name); }}>Delete</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
