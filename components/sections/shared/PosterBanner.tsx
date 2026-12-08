import { IconDrop } from "@/components/motion/IconDrop";
import { Reveal } from "@/components/motion/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const shapes: IconName[] = ["wheel", "cube", "star", "diamond", "bird", "flask", "pen", "rings", "layers"];

// landing places taken from the design: [across, height above the floor]
const spots: [number, number][] = [
  [0.038, 0], [0.099, 0.6], [0.16, 0], [0.226, 0.52], [0.291, 0], [0.338, 0.81], [0.508, 0], [0.619, 0], [0.721, 0.1],
];

const Pic = ({ src }: { src: string }) => <img src={src} alt="" />;

const line = (
  <>
      Web and mobile apps
      <Pic src="/products/naazhi.png" />
      <span className="poster-mid">
        <Pic src="/apps/ai-expense-tracker.png" />
        <small><b>2026</b>PRODUCTS</small>
      </span>
      <Pic src="/products/lab-shot.jpg" />
      Inspired by people
      <Pic src="/products/getfoss-shot.jpg" />
      Products and services
      <Pic src="/apps/kids-word-puzzle.png" />
      <Pic src="/products/naazhi-shot.jpg" />
      Built by Setups Works
  </>
);

/** Banner with a big line that keeps scrolling sideways, and icons that drop into a pile. */
export function PosterBanner() {
  return (
    <section className="section">
      <Reveal className="yellow poster-banner" y={80} blur={0}>
        <svg className="poster-swirl" viewBox="0 0 640 520" fill="none" aria-hidden="true">
          <path d="M-60 330C60 440 250 380 205 230C170 110 20 150 55 300C95 470 330 480 360 270C385 90 250 -20 190 40C110 125 330 190 520 300" />
        </svg>
        <div className="ticker">
          {/* the line twice over, so it loops without a gap; screen readers get it once */}
          <div className="ticker-copy">{line}</div>
          <div className="ticker-copy" aria-hidden="true">{line}</div>
        </div>
        <IconDrop className="yellow-drop" spots={spots} icons={shapes.map((n) => <Icon key={n} name={n} />)} />
      </Reveal>
    </section>
  );
}
