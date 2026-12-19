// Open internships and the facts shown on the careers pages. Edit here: every page reads from this file.
import type { IconName } from "@/components/ui/Icon";
import type { Feature } from "@/types";

export type Role = {
  slug: string;
  title: string;
  icon: IconName;
  /** which entry of serviceArt gives the role its pattern and colour */
  art: number;
  short: string;
  /** one line for the page header */
  intro: string;
  heading: string;
  about: string[];
  responsibilities: Feature[];
  requirements: string[];
  niceToHave: string[];
  tech: string[];
  learn: Feature[];
  /** the four weeks of the month */
  weeks: Feature[];
  /** what you hand over by the end of the month */
  outcomes: string[];
  /** where you will work: an id from careerProducts, and what you do there */
  products: { id: string; work: string }[];
  faqs: [string, string][];
};

/** Facts that are the same for every internship. */
export const terms = {
  type: "Internship",
  duration: "1 month",
  pay: "Unpaid",
  workingOn: "our 5 products and the new Medical ERP",
  location: "Remote",
  team: "Setups Works",
};

export const hiring = {
  jobsOpen: false,
  jobsNote: "We have no full-time openings right now. We will list new jobs here as soon as we hire again.",
  internshipsOpen: true,
};

// three steps, one per card, so keep each line short
export const applySteps: Feature[] = [
  { title: "Apply", text: "Send your resume and work" },
  { title: "Talk", text: "A short chat about you" },
  { title: "Start", text: "Join and ship real work" },
];

const commonFaqs: [string, string][] = [
  ["Is the internship paid?", "No. It is a one month unpaid internship, built for people who want to learn by building real products with us."],
  ["How long is it?", "One month. You work on real tasks from the first week, and you finish with something you shipped."],
  ["Which products will I work on?", "Our 5 products and the new Medical ERP. We match you to the one that fits your skills and interest."],
  ["Do I need to be experienced?", "No. We care more about passion, curiosity and how fast you learn than about years of experience."],
  ["How do I apply?", "Email info@setups.works with your resume, links to your work and the role you want. We reply to every application."],
];

export const roles: Role[] = [
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    icon: "code",
    art: 1,
    short: "Build features end to end, from the screen to the service behind it.",
    intro: "Build features end to end, from the screen a user taps to the service and database behind it.",
    heading: "Ship real features, front to back",
    about: [
      "As a full stack intern you work inside our real codebases, not on practice projects. You take a feature from an idea to a working release: the interface, the API and the data behind it.",
      "You work next to the people who built the products. You review code together, ask questions freely and see your work used by real people by the end of the month.",
    ],
    responsibilities: [
      { title: "Build interfaces", text: "Create responsive screens that match our design and work on every device." },
      { title: "Build services", text: "Write APIs and connect them to the database, with clean, tested endpoints." },
      { title: "Fix and improve", text: "Pick up bugs and small improvements, find the cause and ship a clear fix." },
      { title: "Review and learn", text: "Take part in code reviews, write down what you learn and share it with the team." },
    ],
    requirements: [
      "Good grasp of JavaScript and how the web works",
      "Hands-on with React JS; Next.js is a plus",
      "Basic Java or Spring Boot, or the drive to learn it quickly",
      "Know what an API and a database are, and have built at least one small project",
      "Comfortable with Git and sharing your work on GitHub",
    ],
    niceToHave: ["Experience with any SQL database", "Basic knowledge of deployment", "A deployed project you can show us"],
    tech: ["React JS", "Next.js", "Spring Boot", "JavaScript", "Git and GitHub"],
    learn: [
      { title: "A real production codebase", text: "Learn how real products are structured, tested and released." },
      { title: "Both sides of the stack", text: "Work on the front end and the back end, and see how they fit together." },
      { title: "A shipped feature", text: "Finish the month with work that is live and that you can show in your portfolio." },
    ],
    weeks: [
      { title: "Get set up", text: "Meet the team, set up the project on your machine and read the code of the product you are assigned to. Fix a small first issue." },
      { title: "Build a feature", text: "Take a scoped feature: design the screen, build the API and the data behind it, and open your first pull request." },
      { title: "Review and improve", text: "Respond to code review, add tests, fix bugs and polish the feature until it is ready to release." },
      { title: "Ship and present", text: "Release your work, write short notes on what you built and walk the team through it." },
    ],
    outcomes: ["One feature released in a real product", "Pull requests reviewed and merged by the team", "A short write-up of what you built, for your portfolio"],
    products: [
      { id: "naazhi", work: "Build features across the web app and the services behind it." },
      { id: "growth", work: "Add dashboards and reports for store owners." },
      { id: "lab", work: "Work on the coding workspace and the AI mentor." },
      { id: "openwidget-ai", work: "Work on the Android app and the AI that builds widgets." },
      { id: "getfoss", work: "Improve the catalog, search and GitHub-powered listings." },
      { id: "medical-erp", work: "Help build the first modules of the new ERP." },
    ],
    faqs: commonFaqs,
  },
  {
    slug: "mobile-app-developer",
    title: "Mobile App Developer",
    icon: "mobile",
    art: 6,
    short: "Build and ship mobile apps for Android and iOS.",
    intro: "Build and ship mobile apps for our products.",
    heading: "Put our products in people's pockets",
    about: [
      "Our products reach people on their phones, so mobile matters to us. As a mobile intern you build screens and features and see them running on real devices.",
      "You learn the full path of a mobile app: building it, testing it on a phone, and getting it ready for the store.",
    ],
    responsibilities: [
      { title: "Build mobile screens", text: "Turn designs into smooth mobile screens that feel native on Android and iOS." },
      { title: "Connect to the back end", text: "Call our APIs, handle loading and errors well, and keep data in sync." },
      { title: "Test on devices", text: "Run the app on real phones, find problems and fix them before release." },
      { title: "Prepare releases", text: "Help with builds, app store details and release notes." },
    ],
    requirements: [
      "Good grasp of JavaScript",
      "Hands-on with React or React Native",
      "Understand components, state and navigation",
      "Have built, or started, at least one mobile app or a React app",
      "Comfortable with Git and sharing your work on GitHub",
    ],
    niceToHave: ["Experience with a cross-platform mobile framework", "Know how REST APIs work", "An app you can run and show us"],
    tech: ["React Native", "React JS", "JavaScript", "Git and GitHub"],
    learn: [
      { title: "Mobile from end to end", text: "Go from a screen idea to an app running on a phone." },
      { title: "Cross-platform skills", text: "Build once and run on both Android and iOS." },
      { title: "A working app", text: "Finish with a feature in a real app and a portfolio piece." },
    ],
    weeks: [
      { title: "Get set up", text: "Set up your tools and an Android device or emulator, run the app and read how it is structured. Fix a small first issue." },
      { title: "Build a screen", text: "Take a scoped feature, build the screens and connect them to the API with proper loading and error states." },
      { title: "Test on devices", text: "Test on real phones, fix layout and performance problems and respond to code review." },
      { title: "Prepare a release", text: "Build a release, write the store notes and present what you shipped to the team." },
    ],
    outcomes: ["One mobile feature built and tested on real devices", "A release build prepared with the team", "A short write-up of what you built, for your portfolio"],
    products: [
      { id: "naazhi", work: "Build and improve the mobile app that runs on Android." },
      { id: "getfoss", work: "Work on the mobile app that browses and installs open-source apps." },
      { id: "ai-expense-tracker", work: "Help improve the Android app that tracks spending from bank and UPI messages." },
    ],
    faqs: commonFaqs,
  },
  {
    slug: "marketing",
    title: "Marketing",
    icon: "megaphone",
    art: 3,
    short: "Plan content, social media and campaigns.",
    intro: "Plan and publish the content and campaigns that bring people to our products.",
    heading: "Tell the story of what we build",
    about: [
      "Good products still need people to find them. As a marketing intern you help us explain what we build, in clear words, to the people who need it.",
      "You work on content, social media and campaigns across our 5 products and the Medical ERP, and you learn what works by measuring it.",
    ],
    responsibilities: [
      { title: "Create content", text: "Write posts, short videos and product stories that are clear and useful." },
      { title: "Run social media", text: "Plan a calendar, post on our channels and reply to the community." },
      { title: "Plan campaigns", text: "Help plan and launch small campaigns, from the idea to the results." },
      { title: "Measure and report", text: "Track what gets attention and tell us what to do more of." },
    ],
    requirements: [
      "Strong written English, and Tamil or Hindi is a plus",
      "Active on social platforms and understand how they work",
      "Creative, curious and happy to try ideas and learn from results",
      "Comfortable with simple tools such as Canva or any editing app",
      "Organised, and able to meet deadlines",
    ],
    niceToHave: ["Some content you have created, such as posts or reels", "Basic knowledge of SEO or analytics", "Interest in technology products"],
    tech: ["Canva", "Social media tools", "Analytics", "Email and WhatsApp campaigns"],
    learn: [
      { title: "Marketing a product", text: "See how a software product is positioned, launched and grown." },
      { title: "Content that works", text: "Learn to write and design content people actually read." },
      { title: "Results you can show", text: "Finish with a body of published work and numbers behind it." },
    ],
    weeks: [
      { title: "Learn the products", text: "Use each product, talk to the team and write down who each one is for and what makes it useful." },
      { title: "Plan the content", text: "Build a content calendar for the month and draft your first posts, articles or short videos." },
      { title: "Publish and engage", text: "Publish across our channels, reply to the community and test different formats." },
      { title: "Measure and report", text: "Review what worked, present the numbers and recommend what to do next." },
    ],
    outcomes: ["A month of published content across our channels", "A simple report on reach and engagement", "A content plan for the next month"],
    products: [
      { id: "lab", work: "Create interview-prep content for students and early-career developers." },
      { id: "getfoss", work: "Grow the open-source community with listings, guides and GitHub outreach." },
      { id: "growth", work: "Explain analytics and WhatsApp campaigns to WooCommerce store owners." },
      { id: "naazhi", work: "Tell the story of the one-workspace idea and support the Google Play listing." },
      { id: "ai-expense-tracker", work: "Improve the Google Play page and share simple money tips that bring users." },
    ],
    faqs: commonFaqs,
  },
  {
    slug: "leads",
    title: "Leads",
    icon: "users",
    art: 4,
    short: "Reach clinics and businesses and turn enquiries into customers.",
    intro: "Find the people and businesses who need our products and start the conversation.",
    heading: "Start the conversations that become customers",
    about: [
      "Every project and every customer starts with a conversation. As a leads intern you find businesses that need our products, especially clinics and hospitals for the Medical ERP, and you start those conversations.",
      "You learn how to research, reach out, follow up and keep a clear record, which are skills useful in any business.",
    ],
    responsibilities: [
      { title: "Find prospects", text: "Research clinics, hospitals and businesses that could use our products." },
      { title: "Reach out", text: "Write and send clear messages by email, phone and WhatsApp, and follow up." },
      { title: "Handle enquiries", text: "Reply to people who contact us, understand what they need and pass it to the team." },
      { title: "Keep records", text: "Track every lead, conversation and next step in one simple sheet." },
    ],
    requirements: [
      "Confident communication in English and Tamil, Hindi is a plus",
      "Comfortable speaking with new people on calls and messages",
      "Organised, persistent and polite in follow-ups",
      "Basic skills with spreadsheets and email",
      "Interest in sales, business development or healthcare technology",
    ],
    niceToHave: ["Any experience in sales, events or customer support", "Knowledge of the healthcare sector", "Familiarity with a CRM"],
    tech: ["Spreadsheets", "Email", "WhatsApp Business", "CRM"],
    learn: [
      { title: "How sales works", text: "Learn the path from first message to a signed customer." },
      { title: "Talking to businesses", text: "Build the confidence to speak to owners and decision makers." },
      { title: "Real results", text: "Finish with leads you found and conversations you started." },
    ],
    weeks: [
      { title: "Learn the offer", text: "Understand each product and our services, who they suit and how we explain them in one minute." },
      { title: "Build the list", text: "Research and shortlist businesses to approach, and set up a simple tracker with names, contacts and status." },
      { title: "Reach out", text: "Contact prospects by email, phone and WhatsApp, follow up politely and log every reply." },
      { title: "Hand over and report", text: "Pass qualified conversations to the team and present the numbers and what you learned." },
    ],
    outcomes: ["A researched list of businesses with contact details", "Conversations started and tracked in one sheet", "A summary of replies, objections and next steps"],
    products: [
      { id: "medical-erp", work: "Reach medical practices that could use the new ERP and understand their needs." },
      { id: "growth", work: "Find WooCommerce store owners who would benefit from customer analytics." },
      { id: "services", work: "Handle enquiries for web, mobile and AI projects and pass them to the team." },
    ],
    faqs: commonFaqs,
  },
];

export const findRole = (slug: string) => roles.find((r) => r.slug === slug);
