import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { email, mailto, phone } from "@/data/site";

const cards = [
  { key: "mail", className: "mail", icon: "send", title: ["Write", "to us"], value: email, text: "Tell us what you want to build and when you need it.", href: mailto("New project"), action: "Send an email" },
  { key: "call", className: "call", icon: "mobile", title: ["Talk", "it through"], value: phone, text: "Prefer to explain it out loud? Give us a call.", href: `tel:${phone.replace(/\s/g, "")}`, action: "Call us" },
] as const;

/** The two ways to reach us, as a pair of large cards. */
export function ContactCards() {
  return (
    <section className="section contacts">
      {cards.map((c, i) => (
        <Reveal as="article" className={`contact-card ${c.className}`} key={c.key} y={90} delay={i * 0.15}>
          <span className="contact-art" aria-hidden="true"><i /><i /><b><Icon name={c.icon} /></b></span>
          <h2>{c.title[0]}<br />{c.title[1]}</h2>
          <strong>{c.value}</strong>
          <p>{c.text}</p>
          <Button href={c.href} variant={c.className === "mail" ? "light" : "dark"}>{c.action}</Button>
        </Reveal>
      ))}
    </section>
  );
}
