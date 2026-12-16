// The founder's profile page. The biography, skills, education and films come from the old website.
import { founder } from "@/data/company";
import type { Feature } from "@/types";

export const profilePath = "/about/nitheesh-rajendran";

export const path: Feature[] = [
  { title: "2020", text: "Creating Setups Works." },
  { title: "2021", text: "First client for Setups Works." },
  { title: "2025", text: "Successfully completed 20+ projects." },
  { title: "2026", text: "Building CodeforgeAI." },
];

export const profiles: [label: string, href: string][] = [
  ["Website", founder.website],
  ["Instagram", "https://www.instagram.com/nitheesh.rajendran/"],
  ["LinkedIn", "https://www.linkedin.com/in/nitheeshdr/"],
  ["X", "https://x.com/nitheeshdr"],
  ["GitHub", "https://github.com/nitheeshdr"],
  ["YouTube", "https://www.youtube.com/@nitheeshrajendran"],
  ["IMDb", "https://www.imdb.com/name/nm16304237/"],
  ["Crunchbase", "https://www.crunchbase.com/person/nitheesh-rajendran"],
  ["Wikidata", "https://www.wikidata.org/wiki/Q140500455"],
];

export const knowsAbout = ["Web development", "Mobile app development", "Artificial intelligence", "Software products"];

export const founderFaqs: [question: string, answer: string][] = [
  ["Who is Nitheesh Rajendran?", "Nitheesh Rajendran, also known as Nitheesh D R, is the founder and CEO of Setups Works and a software developer from Elavur, Tamil Nadu."],
  ["When was Setups Works founded?", "Setups Works was founded on 20 June 2020. It makes its own software and builds software for other businesses."],
  ["What does Nitheesh Rajendran work on?", "The company's own products, along with websites, mobile apps and AI software."],
  ["Where did Nitheesh Rajendran study?", "At Vels Institute of Science, Technology & Advanced Studies, for a B.Tech in Computer Science and Engineering (Artificial Intelligence & Machine Learning), 2022 to 2026."],
  ["Has Nitheesh Rajendran made films?", "Yes. Nitheesh directed and wrote the short films Neram and Number Thaan Kaasu."],
  ["How can I contact Nitheesh about a project?", "Use the Start a project page, or write to info@setups.works."],
];

export const titles = ["Film Director", "Software Developer", "Web Designer", "Digital Marketer"];
export const birthPlace = "Elavur, Tamil Nadu, India";
export const languages = ["Tamil", "English"];

export const story: [heading: string, paragraphs: string[]][] = [["Early life", ["Nitheesh Rajendran is an Indian entrepreneur, software developer, and technology enthusiast from Tamil Nadu, India. From a young age he developed a strong interest in computers, design, and the internet. That curiosity moved from learning website development to building complete software products, mobile applications, and AI-powered solutions.", "While pursuing his Bachelor's degree in Artificial Intelligence and Machine Learning, he focused on gaining practical industry experience through real-world projects rather than limiting himself to academic work. That early interest in technology laid the foundation for his entrepreneurial journey."]], ["Career", ["Nitheesh began professionally as a freelance web developer, building websites and digital solutions for businesses and startups. He expanded into full-stack software engineering, mobile application development, UI/UX design, digital marketing, cloud deployment, and artificial intelligence.", "His work spans business websites, e-commerce platforms, AI-powered applications, automation tools, custom dashboards, and enterprise software — alongside branding, SEO, product strategy, and client management. The goal throughout has been to build complete digital ecosystems rather than individual websites or applications."]], ["Setups Works", ["Setups Works is a digital agency founded by Nitheesh Rajendran to help startups, businesses, and enterprises establish a strong digital presence through modern technology.", "Under his leadership the agency focuses on scalable, secure, user-centric digital products. The long-term vision is to grow Setups Works into a globally recognised technology company building software used by businesses around the world."]], ["Software and AI projects", ["Nitheesh has built software applications, AI-powered tools, and digital products across a range of industries — AI business solutions, full-stack SaaS applications, CRM and ERP systems, business automation platforms, e-commerce applications, mobile apps, AI chatbots and content tools, workflow automation, developer tools, dashboards, API and payment gateway integrations, and analytics platforms.", "He works actively with modern technologies including large language models, AI automation, cloud infrastructure, and intelligent software systems."]], ["Cybersecurity research", ["Alongside development, Nitheesh has a growing interest in cybersecurity and web application security. He studies common vulnerabilities, secure coding practices, and application security to understand how digital platforms can be made safer.", "His research focuses on web application security, authentication and API security, secure development practices, security testing, the OWASP Top 10, secure architecture, and vulnerability analysis — with the objective of helping organisations improve the security of their products through responsible research."]], ["Responsible disclosure", ["Nitheesh follows the principles of responsible vulnerability disclosure. When identifying security issues in publicly accessible web applications, he reports them privately to the organisation concerned rather than exposing sensitive information publicly.", "He believes responsible disclosure contributes to a safer internet by allowing organisations to resolve vulnerabilities before they can be exploited."]], ["Films and creative work", ["Beyond technology, Nitheesh has a strong interest in filmmaking and digital storytelling — film direction, story writing, screenplay development, video production, cinematography, editing, motion graphics, creative branding, and digital content creation.", "He believes creativity and technology complement each other, and that the combination is what makes digital experiences engaging."]], ["Vision", ["His long-term vision is to build globally recognised software products that solve real business problems through technology, artificial intelligence, and innovation — establishing Setups Works as an international technology company known for secure, scalable, AI-powered digital solutions."]]];

export const vision = "Build technology that creates impact, solve meaningful problems, empower businesses through innovation, and establish Setups Works as a globally trusted technology brand.";

export const quote = "I started Setups Works because I was tired of seeing great ideas ruined by mediocre execution. We treat every project like it's our own product.";

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
  years: "2022 – 2026",
  url: "https://vistas.ac.in",
};

export const skillGroups: [label: string, items: string[]][] = [
  ["Programming languages", ["JavaScript", "TypeScript", "Python", "Java", "HTML", "CSS", "SQL"]],
  ["Frontend", ["React.js", "Next.js", "Flutter", "React Native", "Tailwind CSS", "Bootstrap"]],
  ["Backend", ["Node.js", "Express.js", "REST APIs"]],
  ["Databases", ["MongoDB", "PostgreSQL", "Firebase", "Supabase", "MySQL"]],
  ["Artificial intelligence", ["Generative AI", "AI Integration", "Prompt Engineering", "AI Automation", "LLM Applications"]],
  ["UI/UX", ["Figma", "Wireframing", "Prototyping", "Product Design"]],
  ["CMS & e-commerce", ["WordPress", "WooCommerce", "Shopify", "Webflow"]],
  ["Cloud & DevOps", ["Git", "GitHub", "Vercel", "Render", "Cloud Deployment"]],
  ["Digital marketing", ["SEO", "Google Ads", "Meta Ads", "Branding", "Social Media Marketing"]],
  ["Cybersecurity", ["Responsible Disclosure", "Security Research", "Secure Development Practices", "Web Security Testing"]],
];

export const films = [
  {
    title: "Neram", year: undefined, poster: "/films/neram.jpg", height: 1120, role: "Director, Writer", format: "Short film · Sci-Fi", url: "https://www.imdb.com/title/tt36239689/",
    text: "A boy's discovery of a time-controlling watch leads him to alter fate, risking the life of a loved one.",
  },
  {
    title: "Number Thaan Kaasu", year: "2024", poster: "/films/number-thaan-kaasu.jpg", height: 1131, role: "Director, Writer", format: "Short film · Drama", url: "https://www.imdb.com/title/tt32792683/",
    text: "Two friends create a virtual wallet for quick cash, unaware a web developer tracks their scam. Their meeting sparks a confrontation and police intervention.",
  },
];

export const podcast = {
  text: "Nitheesh Rajendran hosts the Setups Works podcast, with conversations about building digital products.",
  spotify: "https://open.spotify.com/show/033X7FZ7Z2eoDwq5wj60y9",
  apple: "https://podcasts.apple.com/us/podcast/setups-works/id6795401285",
};
