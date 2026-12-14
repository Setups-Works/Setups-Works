import { Reveal } from "@/components/motion/Reveal";

/** Closing strip: our Hostinger partner badge. */
export function HostingPartner() {
  return (
    <section className="partner" aria-labelledby="partner-title">
      <Reveal>
        <h2 id="partner-title">Our <span>partner.</span></h2>
        <p>We are a Hostinger hosting partner.</p>
        <a className="partner-badge" href="https://www.hostinger.com/in?REFERRALCODE=setupsworks" target="_blank" rel="noopener noreferrer sponsored">
          <img src="/partners/hostinger-badge.svg" alt="Hostinger partner badge" width={320} height={120} loading="lazy" />
        </a>
      </Reveal>
    </section>
  );
}
