import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { email } from "@/data/site";

/** Closing call to action on a role page; the Apply link opens the form at the top of the page. */
export function ApplyCta({ title }: { title: string }) {
  return (
    <section className="section">
      <Reveal className="apply-cta" y={60}>
        <div>
          <h2>Ready to apply for the {title} internship?</h2>
          <p>It takes about five minutes. Questions first? Write to {email}.</p>
        </div>
        <Button href="#apply" variant="dark">Apply now</Button>
      </Reveal>
    </section>
  );
}
