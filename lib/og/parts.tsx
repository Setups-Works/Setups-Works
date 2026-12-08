// Share-image versions of the site's own pieces: patterns, tags, cards and phones.
// The image generator only understands flex boxes and inline styles.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { paths, type IconName } from "@/components/ui/Icon";
import type { FanItem, Pattern, Tag } from "@/lib/og-cards";

const types: Record<string, string> = { ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

export async function inline(file: string) {
  const data = await readFile(path.join(process.cwd(), "public", file));
  return `data:${types[path.extname(file)]};base64,${data.toString("base64")}`;
}

/** A JPEG screenshot with its height over width, read from the file's frame header, so phones fit it exactly. */
export async function screenshot(file: string) {
  const data = await readFile(path.join(process.cwd(), "public", file));
  let at = 2;
  while (data[at + 1] < 0xc0 || data[at + 1] > 0xc3) at += 2 + data.readUInt16BE(at + 2);
  return { src: `data:image/jpeg;base64,${data.toString("base64")}`, ratio: data.readUInt16BE(at + 5) / data.readUInt16BE(at + 7) };
}

export type Shot = Awaited<ReturnType<typeof screenshot>>;

export const ink = "#16161a";
/** the generator ships one weight, so headings are thickened by hand */
export const bold = (colour: string, by = 1.4) => `${by}px 0 ${colour}, -${by}px 0 ${colour}`;

export const Glyph = ({ name, size, color = ink }: { name: IconName; size: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
);

const count = (n: number) => Array.from({ length: n }, (_, i) => i);
const faint = "rgba(255,255,255,0.13)";

/** The artwork behind a coloured panel, as on the service and blog pages. */
export const Backdrop = ({ pattern }: { pattern: Pattern }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", overflow: "hidden" }}>{shapes(pattern)}</div>
);

function shapes(pattern: Pattern) {
  if (pattern === "rings")
    return count(9).map((i) => {
      const r = 60 + i * 100;
      return <div key={i} style={{ position: "absolute", left: 1040 - r, top: 80 - r, width: r * 2, height: r * 2, borderRadius: r, border: `40px solid ${faint}` }} />;
    });
  if (pattern === "grid")
    return count(8 * 15).map((i) => (
      <div key={i} style={{ position: "absolute", left: 30 + (i % 15) * 80, top: 30 + Math.floor(i / 15) * 80, width: 22, height: 22, borderRadius: 11, background: faint }} />
    ));
  if (pattern === "blocks")
    return count(40).map((i) => (
      <div key={i} style={{ position: "absolute", left: (i % 8) * 150 + (Math.floor(i / 8) % 2) * 75, top: Math.floor(i / 8) * 150, width: 75, height: 150, background: faint }} />
    ));
  if (pattern === "rays")
    return count(11).map((i) => (
      <div key={i} style={{ position: "absolute", left: 870, top: -320, width: 50, height: 1900, background: faint, transform: `rotate(${i * 16.4}deg)` }} />
    ));
  const colours = pattern === "fan" ? ["rgba(255,93,143,0.3)", "rgba(255,179,71,0.3)", "rgba(75,224,196,0.3)"] : [faint];
  return count(18).map((i) => (
    <div key={i} style={{ position: "absolute", left: -200 + i * 90, top: -300, width: 40, height: 1300, background: colours[i % colours.length], transform: "rotate(40deg)" }} />
  ));
}

/** The floating name tag with its little pointer. */
export const Bubble = ({ tag: [text, color], left, top, tilt }: { tag: Tag; left: number; top: number; tilt: number }) => (
  <div style={{ position: "absolute", left, top, display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(${tilt}deg)` }}>
    <div style={{ display: "flex", padding: "12px 24px", borderRadius: 18, background: color, color: "#fff", fontSize: 25, boxShadow: "0 10px 24px rgba(0,0,0,0.22)" }}>@{text}</div>
    <div style={{ width: 18, height: 18, marginTop: -10, background: color, transform: "rotate(45deg)" }} />
  </div>
);

const Tile = ({ icon, size, left, top, tilt }: { icon: IconName; size: number; left: number; top: number; tilt: number }) => (
  <div style={{ position: "absolute", left, top, width: size, height: size, borderRadius: size / 4, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `rotate(${tilt}deg)`, boxShadow: "0 28px 56px rgba(0,0,0,0.3)" }}>
    <Glyph name={icon} size={size * 0.5} />
  </div>
);

/** The three floating icon tiles of a service page. */
export const Tiles = ({ icon }: { icon: IconName }) => (
  <div style={{ display: "flex" }}>
    <Tile icon="spark" size={170} left={680} top={230} tilt={-11} />
    <Tile icon="layers" size={170} left={950} top={230} tilt={11} />
    <Tile icon={icon} size={250} left={775} top={190} tilt={0} />
  </div>
);

/** A row of fanned cards, as on the home, apps and products pages. */
export const Fan = ({ items }: { items: (FanItem & { src?: string })[] }) => {
  const mid = (items.length - 1) / 2;
  const step = Math.min(215, 900 / Math.max(items.length - 1, 1));
  return (
    <div style={{ display: "flex" }}>
      {items.map((item, i) => (
        <div key={item.name} style={{ position: "absolute", left: 600 + (i - mid) * step - 120, top: 345 + (i - mid) * (i - mid) * 9, width: 240, height: 300, borderRadius: 32, background: item.color, color: "#fff", display: "flex", flexDirection: "column", padding: 24, transform: `rotate(${(i - mid) * 5}deg)`, boxShadow: "0 20px 44px rgba(0,0,0,0.22)" }}>
          <div style={{ width: 84, height: 84, borderRadius: 22, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", color: ink, fontSize: 44 }}>
            {item.src ? <img src={item.src} width={84} height={84} alt="" style={{ objectFit: "cover" }} /> : item.icon ? <Glyph name={item.icon} size={46} /> : item.name[0]}
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 25, lineHeight: 1.1, textShadow: bold("#fff", 0.8) }}>{item.name}</div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 17, opacity: 0.85 }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
};

const Phone = ({ shot: { src, ratio }, left, top, tilt }: { shot: Shot; left: number; top: number; tilt: number }) => (
  <div style={{ position: "absolute", left, top, width: 218, height: Math.round(200 * ratio) + 18, borderRadius: 36, background: "#0b0b0d", border: "3px solid #55555c", display: "flex", padding: 6, transform: `rotate(${tilt}deg)`, boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>
    <img src={src} width={200} height={Math.round(200 * ratio)} alt="" style={{ borderRadius: 28 }} />
  </div>
);

/** Three screens of an app, in the site's phone frame. */
export const Phones = ({ shots: [a, b, c] }: { shots: Shot[] }) => (
  <div style={{ display: "flex" }}>
    <Phone shot={b} left={680} top={170} tilt={-8} />
    <Phone shot={c} left={940} top={170} tilt={8} />
    <Phone shot={a} left={810} top={120} tilt={0} />
  </div>
);
