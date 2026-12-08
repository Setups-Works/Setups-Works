// The share image of every page, drawn at build time from the site's own pieces.
import { ImageResponse } from "next/og";
import { cardKey, cards, type Art, type Card } from "@/lib/og-cards";
import { Backdrop, bold, Bubble, Fan, ink, inline, Phones, screenshot, Tiles } from "@/lib/og/parts";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(cards).map((p) => ({ key: cardKey(p) }));

/** Reads the files an artwork needs before drawing. */
async function artwork(art: Art) {
  switch (art.kind) {
    case "tiles":
      return <Tiles icon={art.icon} />;
    case "fan":
      return <Fan items={await Promise.all(art.items.map(async (item) => ({ ...item, src: item.image && (await inline(item.image)) })))} />;
    case "phones":
      return <Phones shots={await Promise.all(art.shots.map(screenshot))} />;
    case "shot":
      return (
        <div style={{ position: "absolute", left: 660, top: 170, width: 560, height: 430, display: "flex", borderRadius: 24, overflow: "hidden", background: "#fff", transform: "rotate(-3deg)", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }}>
          <img src={await inline(art.image)} width={560} height={430} alt="" style={{ objectFit: "cover", objectPosition: "left top" }} />
        </div>
      );
    case "photo":
      return (
        <div style={{ position: "absolute", left: 750, top: 70, width: 380, height: 490, display: "flex", padding: 16, borderRadius: 30, background: "#fff", transform: "rotate(4deg)", boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>
          <img src={await inline(art.image)} width={348} height={458} alt="" style={{ objectFit: "cover", borderRadius: 18 }} />
        </div>
      );
    case "logo":
      return (
        <div style={{ position: "absolute", left: 790, top: 160, width: 300, height: 300, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 66, background: "#fff", transform: "rotate(6deg)", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }}>
          <img src={await inline(art.image)} width={210} height={210} alt="" style={{ borderRadius: 44 }} />
        </div>
      );
    case "stats":
      return (
        <div style={{ position: "absolute", left: 60, top: 400, width: 1080, display: "flex", justifyContent: "space-between" }}>
          {art.items.map(([figure, label], i) => (
            <div key={label} style={{ width: 255, height: 170, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 30, background: i === art.items.length - 1 ? ink : "#fff", color: i === art.items.length - 1 ? "#fff" : ink }}>
              <div style={{ display: "flex", fontSize: 66, textShadow: bold(i === art.items.length - 1 ? "#fff" : ink) }}>{figure}</div>
              <div style={{ display: "flex", fontSize: 20, opacity: 0.7 }}>{label}</div>
            </div>
          ))}
        </div>
      );
  }
}

function Heading({ card, colour, centred }: { card: Card; colour: string; centred: boolean }) {
  const [first, second] = card.title;
  const longest = Math.max(first.length, second?.length ?? 0);
  const size = centred ? 64 : longest > 40 ? 50 : longest > 22 ? 56 : longest > 15 ? 64 : 78;
  const line = { display: "flex", fontSize: size, lineHeight: 1.12, letterSpacing: -2, textAlign: centred ? ("center" as const) : ("left" as const), textShadow: bold(colour) };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: centred ? "center" : "flex-start" }}>
      <div style={{ display: "flex", fontSize: 19, letterSpacing: 6, marginBottom: 14, textShadow: bold(colour, 0.7) }}>{card.eyebrow}</div>
      <div style={line}>{first}</div>
      {second ? <div style={{ ...line, transform: "skewX(-10deg)" }}>{second}</div> : null}
    </div>
  );
}

export async function GET(_: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const card = Object.entries(cards).find(([p]) => cardKey(p) === key)![1];
  const onPanel = !!card.color;
  const colour = onPanel ? "#ffffff" : ink;
  const [logo, art] = await Promise.all([inline(onPanel ? "/brand/setups-works-white.png" : "/brand/setups-works.png"), artwork(card.art)]);
  // above the phones, the first tag moves aside so it does not cover a screen
  const spots = card.art.kind === "phones" ? [[960, 50]] : onPanel ? [[660, 90], [900, 500]] : [[80, 190], [960, 250]];
  const mark = <img src={logo} width={170} height={56} alt="" style={{ objectFit: "contain", objectPosition: "left" }} />;

  return new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", overflow: "hidden", background: card.color ?? "#f6f6f6", color: colour }}>
        {card.pattern ? <Backdrop pattern={card.pattern} /> : null}
        {/* keeps the words readable where the pattern runs behind them */}
        {card.color ? <div style={{ position: "absolute", left: 0, top: 0, width: 800, height: 630, backgroundImage: `linear-gradient(90deg, ${card.color} 55%, ${card.color}00)` }} /> : null}

        {onPanel ? (
          <div style={{ position: "absolute", left: 64, top: 56, width: 560, height: 520, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {mark}
            <Heading card={card} colour={colour} centred={false} />
            <div style={{ display: "flex" }}>
              <div style={{ display: "flex", padding: "13px 28px", borderRadius: 99, background: "#fff", color: ink, fontSize: 23 }}>setups.works</div>
            </div>
          </div>
        ) : (
          <div style={{ position: "absolute", left: 0, top: 40, width: 1200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            {mark}
            <div style={{ display: "flex", marginTop: 20 }}>
              <Heading card={card} colour={colour} centred />
            </div>
          </div>
        )}

        {art}
        {card.tags.map((tag, i) => (
          <Bubble key={tag[0]} tag={tag} left={spots[i][0]} top={spots[i][1]} tilt={i ? 5 : -5} />
        ))}
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
