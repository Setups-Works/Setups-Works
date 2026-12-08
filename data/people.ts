export type Person = { name: string; role: string; bio: string; place?: string; photo?: string; color: string; skills: string[]; profile?: string };

export const people: Person[] = [
  {
    name: "Nitheesh Rajendran",
    role: "Founder & CEO",
    place: "Elavur, Tamil Nadu",
    photo: "/founder-portrait.jpg",
    color: "#1d1d1f",
    skills: ["Products", "Websites", "Mobile apps", "AI software"],
    profile: "/about/nitheesh-rajendran",
    bio: "A software developer and entrepreneur from Tamil Nadu, Nitheesh leads Setups Works and its products, and works on the websites, mobile apps and AI software we build.",
  },
  {
    name: "Kamesh",
    role: "Co-Founder",
    color: "#2f3fb8",
    skills: ["Java", "Spring Boot", "REST APIs", "SQL"],
    bio: "A software developer who works in Java, Spring Boot, REST APIs and SQL. Kamesh builds backends that can grow, and likes trying new ways to put AI to use.",
  },
];
