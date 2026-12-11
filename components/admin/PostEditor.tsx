"use client";
import { useActionState, useMemo, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import type { State } from "@/lib/admin/actions";
import type { PostRecord } from "@/lib/content/blog";
import { cleanHtml, readingMinutes, slugify } from "@/lib/content/slug";

type Props = {
  post?: PostRecord;
  categories: string[];
  action: (prev: State, fd: FormData) => Promise<State>;
  images: string[];
};

const snippets: [label: string, title: string, open: string, close: string, sample: string][] = [
  ["H2", "Section heading", "<h2>", "</h2>", "Heading"],
  ["H3", "Sub-heading", "<h3>", "</h3>", "Sub-heading"],
  ["B", "Bold", "<strong>", "</strong>", "bold text"],
  ["I", "Italic", "<em>", "</em>", "italic text"],
  ["List", "Bulleted list", "<ul>\n<li>", "</li>\n<li>Next point</li>\n</ul>", "First point"],
  ["1.", "Numbered list", "<ol>\n<li>", "</li>\n<li>Next step</li>\n</ol>", "First step"],
  ["Quote", "Quote", "<blockquote><p>", "</p></blockquote>", "A quote"],
];

function Buttons({ draftOnly }: { draftOnly: boolean }) {
  const { pending } = useFormStatus();
  return (
    <div className="adm-actions">
      <button type="submit" name="intent" value="draft" className="adm-btn" disabled={pending}>Save as draft</button>
      <button type="submit" name="intent" value="publish" className="adm-btn primary" disabled={pending}>{pending ? "Saving…" : draftOnly ? "Publish" : "Save and publish"}</button>
    </div>
  );
}

export function PostEditor({ post, categories, action, images }: Props) {
  const [state, run] = useActionState(action, {} as State);
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [touchedSlug, setTouchedSlug] = useState(Boolean(post));
  const [content, setContent] = useState(post?.content ?? "");
  const [preview, setPreview] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const today = (post?.publishedAt ?? new Date().toISOString()).slice(0, 10);

  const wrap = (open: string, close: string, sample: string) => {
    const el = area.current;
    if (!el) return;
    const { selectionStart: a, selectionEnd: b, value } = el;
    const picked = value.slice(a, b) || sample;
    setContent(value.slice(0, a) + open + picked + close + value.slice(b));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(a + open.length, a + open.length + picked.length); });
  };
  const link = () => {
    const url = prompt("Link address (https://… or /page)");
    if (url) wrap(`<a href="${url.replace(/"/g, "&quot;")}">`, "</a>", "link text");
  };
  const image = (name: string) => wrap(`<img src="/media/${name}" alt="`, `">`, "describe the image");

  const html = useMemo(() => cleanHtml(content), [content]);
  const words = useMemo(() => content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).filter(Boolean).length, [content]);

  return (
    <form action={run} className="adm-editor">
      <div className="adm-editor-main">
        <label className="adm-field">
          <span>Title</span>
          <input name="title" value={title} maxLength={200} required className="adm-title-input" placeholder="Write a clear, plain title"
            onChange={(e) => { setTitle(e.target.value); if (!touchedSlug) setSlug(slugify(e.target.value)); }} />
        </label>

        <div className="adm-field">
          <div className="adm-field-head">
            <span>Article <small>HTML · {words} words · about {readingMinutes(content)} min read</small></span>
            <div className="adm-seg" role="tablist">
              <button type="button" role="tab" aria-selected={!preview} onClick={() => setPreview(false)}>Write</button>
              <button type="button" role="tab" aria-selected={preview} onClick={() => setPreview(true)}>Preview</button>
            </div>
          </div>
          {!preview && (
            <div className="adm-toolbar" role="toolbar" aria-label="Insert">
              {snippets.map(([label, hint, open, close, sample]) => (
                <button type="button" key={label} title={hint} onClick={() => wrap(open, close, sample)}>{label}</button>
              ))}
              <button type="button" title="Link" onClick={link}>Link</button>
              {images.length > 0 && (
                <select aria-label="Insert an uploaded image" value="" onChange={(e) => e.target.value && image(e.target.value)}>
                  <option value="">Image…</option>
                  {images.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              )}
            </div>
          )}
          <textarea ref={area} name="content" value={content} onChange={(e) => setContent(e.target.value)} hidden={preview} rows={26} spellCheck required
            className="adm-code" placeholder={"<p>Start with one clear paragraph.</p>\n<h2>A section heading</h2>\n<p>…</p>"} />
          {preview && (
            <article className="adm-preview article"><div className="prose" dangerouslySetInnerHTML={{ __html: html || "<p><em>Nothing to preview yet.</em></p>" }} /></article>
          )}
        </div>

        <label className="adm-field">
          <span>Short summary <small>{"shown on cards and in search results"}</small></span>
          <textarea name="excerpt" defaultValue={post?.excerpt} rows={2} maxLength={500} required />
        </label>
      </div>

      <aside className="adm-editor-side">
        <section className="adm-card">
          <h3>Publish</h3>
          <p className="adm-muted">
            {post ? <>Status: <b className={`adm-pill ${post.status}`}>{post.status}</b></> : "New article"}
          </p>
          <label className="adm-field">
            <span>Date shown on the article</span>
            <input type="date" name="publishedAt" defaultValue={today} required />
          </label>
          <Buttons draftOnly={post?.status === "draft"} />
          {state.error && <p className="adm-flash error" role="alert">{state.error}</p>}
        </section>

        <section className="adm-card">
          <h3>Details</h3>
          <label className="adm-field">
            <span>Web address</span>
            <div className="adm-prefix"><i>/blog/</i><input name="slug" value={slug} maxLength={100} required onChange={(e) => { setTouchedSlug(true); setSlug(slugify(e.target.value)); }} /></div>
            {post && slug !== post.slug && <small className="adm-warn">The old address will stop working. Links to it will show a 404.</small>}
          </label>
          <label className="adm-field">
            <span>Category</span>
            <select name="category" defaultValue={post?.category ?? categories[0]}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          <label className="adm-field">
            <span>Tags <small>comma separated</small></span>
            <input name="tags" defaultValue={post?.tags.join(", ")} maxLength={300} />
          </label>
        </section>

        <section className="adm-card">
          <h3>Search results</h3>
          <label className="adm-field">
            <span>SEO title</span>
            <input name="seoTitle" defaultValue={post?.seoTitle} maxLength={120} />
          </label>
          <label className="adm-field">
            <span>SEO description</span>
            <textarea name="seoDescription" defaultValue={post?.seoDescription} rows={3} maxLength={300} />
          </label>
          <p className="adm-muted">Left empty, the title and summary are used.</p>
        </section>
      </aside>
    </form>
  );
}
