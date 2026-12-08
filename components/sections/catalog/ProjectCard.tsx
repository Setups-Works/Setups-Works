import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Project } from "@/types";

const swatches = ["#1f5fd6", "#c2332c", "#24704a", "#23232a"];
const bubbles = [[8, 3], [22, 5], [38, 2], [66, 4], [80, 2.4], [90, 6]];

/** The moving picture for a project; its styles are in styles/sections/story.css. */
function Art({ project }: { project: Project }) {
  const icon = <Icon name={project.icon!} />;
  switch (project.slug) {
    case "elephant-studio":
      return (
        <>
          <span className="centre">
            <svg viewBox="0 0 100 100">
              <path d="M35 12 50 20 65 12 92 26 83 45 72 40V90H28V40L17 45 8 26Z" />
            </svg>
          </span>
          {swatches.map((color, i) => (
            <i key={color} className="swatch" style={{ left: `${35 + i * 10}%`, background: color, animationDelay: `${i * 2}s` }} />
          ))}
        </>
      );
    case "ru-enterprises":
      return (
        <>
          <i className="road" />
          <i className="car">{icon}</i>
          {["Waiting", "On the way", "Delivered"].map((step, i) => (
            <i key={step} className="step" style={{ left: `${20 + i * 30}%`, animationDelay: `${i * 2}s` }}>{step}</i>
          ))}
        </>
      );
    case "naturesjoy-store":
      return (
        <>
          {["#f6a9b8", "#fff2b0", "#b9dcff"].map((color, i) => (
            <i key={color} className="soap" style={{ left: `${14 + i * 26}%`, top: `${i === 1 ? 6 : 12}rem`, background: color, rotate: `${(i - 1) * 12}deg`, animationDelay: `${-i * 1.3}s` }} />
          ))}
          {bubbles.map(([x, size], i) => (
            <i key={x} className="bubble" style={{ left: `${x}%`, width: `${size}rem`, height: `${size}rem`, animationDelay: `${-i * 1.2}s` } as CSSProperties} />
          ))}
        </>
      );
    case "dragon-ryu-arts-academy":
      return (
        <>
          <i className="rays" />
          <i className="belt" />
          <i className="centre">{icon}</i>
        </>
      );
    default:
      return (
        <>
          <i className="ring" />
          <i className="centre">{icon}</i>
          <i className="bar one" /><i className="bar two" /><i className="bar three" />
        </>
      );
  }
}

/** One client project: its picture, what it is, and links. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal as="article" className="story-card feature" y={110}>
      <div className={`story-art art-${project.slug}`} aria-hidden="true">
        <Art project={project} />
      </div>
      <div className="story-text">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="story-links">
          <Button href={`/projects/${project.slug}`} variant="light">Read more</Button>
          {project.url && <Button href={project.url} variant="light">Visit site</Button>}
        </div>
      </div>
    </Reveal>
  );
}
