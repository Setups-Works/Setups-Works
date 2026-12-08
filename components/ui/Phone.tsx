/**
 * Phone mockup. `status` says what is at the top of the screenshot: a status bar to crop away
 * (default), one that already has its own camera ("own"), or none at all.
 */
export function Phone({ src, alt, status = "crop", className = "", lazy = true }: {
  src: string; alt: string; status?: "crop" | "own" | "none"; className?: string; lazy?: boolean;
}) {
  return (
    <span className={`phone ${status} ${className}`.trim()}>
      <span>
        <img src={src} alt={alt} loading={lazy ? "lazy" : undefined} draggable={false} />
        {status !== "own" && <u />}
      </span>
    </span>
  );
}
