"use client";
import { Reveal } from "@/components/motion/Reveal";
import { Words } from "@/components/motion/Words";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { Phone } from "@/components/ui/Phone";
import { playLink } from "@/data/apps";
import { screenSrc, type AppContent } from "@/data/appContent";
import { useGsap } from "@/hooks/useGsap";
import { gsap } from "@/lib/motion";
import type { StoreApp } from "@/types";

/** The app page header: name and store button on the left, three of its screens on the right. */
export function AppHero({ app, screens, color, status }: { app: StoreApp; screens: AppContent["screens"]; color: string; status: AppContent["status"] }) {
  const ref = useGsap<HTMLElement>((el) => {
    gsap.fromTo(el.querySelectorAll(".app-phone"),
      { opacity: 0, y: "18rem" },
      { opacity: 1, y: 0, clearProps: "transform,opacity", duration: 1, ease: "back.out(1.4)", stagger: 0.14, delay: 0.3 });
  });
  return (
    <header ref={ref} className="section svc-hero">
      <div className="service-art svc-panel art-rings" style={{ backgroundColor: color, "--panel-color": color } as React.CSSProperties}>
        <div className="svc-copy">
          <AppLink className="svc-back" href="/apps">← All apps</AppLink>
          <img className="app-logo" src={app.logo} alt={`${app.name} icon`} />
          <Reveal as="p" className="eyebrow">{`${app.category.toUpperCase()} APP FOR ANDROID`}</Reveal>
          <Words as="h1" lines={[app.name]} />
          <Reveal as="p" className="svc-intro" delay={0.3}>{app.summary}</Reveal>
          <Reveal className="svc-actions" delay={0.45}>
            <Button href={playLink(app.packageId)} variant="light">Get it on Google Play</Button>
            {app.productPage && <Button href={app.productPage} variant="light" className="ghost">{`About ${app.name}`}</Button>}
            {app.source && <Button href={app.source} variant="light" className="ghost">Source on GitHub</Button>}
          </Reveal>
        </div>

        <div className="app-phones">
          {screens.slice(0, 3).map(([n, alt], i) => (
            <span className={`app-phone p${i}`} key={n}>
              <Phone src={screenSrc(app.slug, n)} alt={`${app.name}: ${alt}`} status={status} lazy={false} />
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
