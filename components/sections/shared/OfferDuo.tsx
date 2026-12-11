"use client";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { MiniIcons } from "@/components/ui/MiniIcons";
import { useCatalog } from "@/lib/content/CatalogContext";

const pop = { type: "spring", stiffness: 110, damping: 14 } as const;
const seen = { once: true, amount: 0.2 };

/** The two halves of the company, side by side: our own products and our services. */
export function OfferDuo() {
  const { products, services } = useCatalog();
  return (
    <section className="section duo">
      <Reveal className="duo-card own" y={80}>
        <div className="duo-art" aria-hidden="true">
          {products.map((p, i) => (
            <motion.span
              key={p.slug} className="duo-logo"
              initial={{ opacity: 0, scale: 0.4, y: 60 }} whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={seen} transition={{ ...pop, delay: 0.2 + i * 0.12 }}
            >
              <img src={p.logo} alt="" />
            </motion.span>
          ))}
        </div>
        <div className="duo-copy">
          <MiniIcons icons={["layers"]} className="start" reveal={false} />
          <h3>Products<br />we own</h3>
          <p>We build and run our own: Naazhi, GetFoss, Growth and Setups Works Lab.</p>
          <Button href="/products" variant="light">See products</Button>
        </div>
      </Reveal>

      <Reveal className="duo-card serve" y={80} delay={0.15}>
        <div className="duo-art" aria-hidden="true">
          <svg className="duo-stem" viewBox="0 0 600 640" fill="none">
            <defs>
              <linearGradient id="duo-stem" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#e2461c" />
                <stop offset="0.5" stopColor="#b8327a" />
                <stop offset="1" stopColor="#f0a43a" />
              </linearGradient>
            </defs>
            <path
              d="M390 160C260 230 215 350 270 440C320 525 480 625 550 530C610 440 480 385 395 460C335 515 305 580 295 640"
              stroke="url(#duo-stem)" strokeWidth="22" strokeLinecap="round"
            />
          </svg>
          <motion.div
            className="duo-flower"
            initial={{ opacity: 0, scale: 0.3, rotate: -90 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={seen} transition={{ type: "spring", stiffness: 60, damping: 16, delay: 0.25 }}
          >
            <div className="duo-spin">
              {services.slice(0, 8).map((s, i) => (
                <span key={s.slug} className="duo-petal" style={{ rotate: `${i * 45}deg` }}>
                  <i style={{ rotate: `${-i * 45}deg` }}><Icon name={s.icon} /></i>
                </span>
              ))}
              <b><Icon name="code" /></b>
            </div>
          </motion.div>
        </div>
        <div className="duo-copy">
          <MiniIcons icons={["spark"]} className="start" reveal={false} />
          <h3>Services<br />for your business</h3>
          <p>Web and mobile apps, AI, design, e-commerce, CRM, SaaS and custom software.</p>
          <Button href="/services" variant="dark">See services</Button>
        </div>
      </Reveal>
    </section>
  );
}
