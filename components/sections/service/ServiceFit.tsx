import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";

/** Who the service suits, on the dark background of the apps section. */
export function ServiceFit({ items }: { items: string[] }) {
  return (
    <section className="section svc-fit">
      <div className="svc-dark">
        <Words as="h2" className="h2" lines={["Good for", "teams like yours"]} />
        <Reveal as="ol" stagger={0.14} y={60}>
          {items.map((item, i) => (
            <li key={item}>
              <b>{i + 1}</b>
              {item}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
