// Longer reading for each service page: an overview and common questions.
// Search engines read these, so keep every statement true.

type Content = {
  /** page title in search results (" — Setups Works" is added) */
  seoTitle: string;
  keywords: string[];
  heading: string;
  overview: string[];
  faqs: [question: string, answer: string][];
};

const cost: Content["faqs"][number] = [
  "How much does it cost?",
  "It depends on what the first version has to do. We talk it through, write down the features, and give you a price for that list before any building starts.",
];

export const serviceContent: Record<string, Content> = {
  "web-development": {
    seoTitle: "Web Development Company in India",
    keywords: ["web development company India", "business website development", "web application development", "custom web app"],
    heading: "Websites and web apps built around how your business works",
    overview: [
      "A website is often the first thing a customer sees, and a web application is often where your team spends its day. Setups Works builds both: company websites that explain what you do clearly, and browser-based tools for bookings, orders, customers and reports.",
      "We start with the pages and tasks that matter most, design them for phones first, and build them so they load quickly and can be read properly by search engines. Your team gets a way to update text and images, so small changes do not need a developer.",
      "After launch we help with hosting, your domain, analytics and fixes, and add features as the business asks for them.",
    ],
    faqs: [
      cost,
      ["Will my website work on mobile phones?", "Yes. We design for small screens first and then widen the layout for tablets and desktops."],
      ["Can I edit the content myself?", "Where you need it, we add an admin area so your team can update text, images and listings."],
      ["Can you redesign a website I already have?", "Yes. We look at what works today, keep what is useful and rebuild the rest, taking care of your existing page addresses."],
    ],
  },
  "mobile-app-development": {
    seoTitle: "Mobile App Development Company in India",
    keywords: ["mobile app development India", "Android app development", "React Native developers", "Flutter app development"],
    heading: "Android and cross-platform apps, from first screen to the store",
    overview: [
      "Setups Works publishes its own apps on Google Play, including a notes workspace, an expense tracker and learning games. We use the same steps for client apps: design, build, test, prepare the store listing and release.",
      "We build with native Android tools, React Native or Flutter, depending on what the app has to do and which phones your users carry. If you already have a website or system, the app can share its accounts and data.",
      "An app needs care after release. Phone systems change and users ask for things, so we stay for updates and fixes.",
    ],
    faqs: [
      cost,
      ["Do you publish the app on Google Play?", "Yes. We prepare the listing, screenshots and policy forms and take the app through release."],
      ["Should I build for Android only or also iPhone?", "That depends on your customers. We will ask who uses the app and recommend a native or cross-platform build from there."],
      ["Can the app work without internet?", "Many features can. Tell us what people need offline and we design the data storage around it."],
    ],
  },
  ai: {
    seoTitle: "AI Product Development and Automation",
    keywords: ["AI development company India", "AI assistant development", "business automation with AI", "add AI to my app"],
    heading: "AI that does a real job inside your product",
    overview: [
      "AI is useful when it removes a task people repeat every day: answering the same questions, reading messages, drafting replies, sorting records or finding an answer in your own documents. We build those features into products people already use.",
      "Our own products use AI this way. Naazhi lets you pick the AI you work with or switch it off, and our expense tracker answers questions about your own spending.",
      "We keep a person in control of anything important, make results easy to check, and build so the AI provider can be changed later.",
    ],
    faqs: [
      cost,
      ["Can the assistant answer from our own data?", "Yes. We connect it to the information you choose and limit what it can read and do."],
      ["Is our data safe?", "We agree what data is used and where it is processed before building, and share only what the feature needs."],
      ["Do we need AI at all?", "Not always. If a simple rule or a better screen solves the problem, we will say so."],
    ],
  },
  "ui-ux-design": {
    seoTitle: "UI/UX Design Services",
    keywords: ["UI UX design company India", "app design services", "website design", "clickable prototype", "design system"],
    heading: "Screens people understand the first time they see them",
    overview: [
      "Good design is mostly about order: what a person sees first, what they do next and how they know it worked. We map those paths before drawing the final screens.",
      "You get wireframes to agree the flow, visual design that fits your brand, and a clickable prototype to try before any code is written. Changing a drawing is quicker and cheaper than changing a finished product.",
      "We can hand the designs to your developers with reusable components, or build the product ourselves.",
    ],
    faqs: [
      cost,
      ["Can you design without building?", "Yes. We can deliver the designs and prototype for your own developers."],
      ["Can you improve an existing app or website?", "Yes. We look for where people get stuck and redesign those parts first."],
      ["What do you need from us?", "Your goals, who the users are, any brand material you have and a person who can answer questions."],
    ],
  },
  "e-commerce": {
    seoTitle: "E-Commerce Website Development",
    keywords: ["ecommerce website development India", "WooCommerce developers", "Shopify store setup", "custom online store", "payment gateway integration"],
    heading: "Online stores that handle payments, orders and stock",
    overview: [
      "Some shops are best served by a ready platform such as WooCommerce or Shopify. Others sell made-to-order or configurable products that need their own pricing and steps. We do both, and tell you which fits.",
      "We built a custom store for Elephant Studio, where buyers choose a shirt's style, colours and fit before paying, and a store for Naturesjoy's handmade soaps.",
      "A store includes the parts behind the counter too: payments, coupons, invoices, orders, returns, stock and GST reporting.",
    ],
    faqs: [
      cost,
      ["WooCommerce, Shopify or custom?", "It depends on your products, order volume and how much you want to change. We recommend one after seeing your catalogue."],
      ["Which payment methods can the store accept?", "We integrate a payment gateway suited to your business, such as Razorpay, with the methods it supports."],
      ["Can customers order custom products?", "Yes. Options, measurements and price rules can be part of the product page."],
    ],
  },
  "digital-marketing": {
    seoTitle: "Digital Marketing Services",
    keywords: ["digital marketing company India", "SEO services", "social media marketing", "WhatsApp campaigns"],
    heading: "Search, social and campaigns you can measure",
    overview: [
      "Marketing works better when it is connected to the website or store it sends people to. We look after both sides: the pages people land on and the way they find them.",
      "That includes making pages clear to search engines, planning social content, running campaigns and setting up analytics so you can see which effort brings enquiries and orders.",
      "We also build Growth, our own tool for online stores with visitor analytics and campaigns, so measuring is part of how we work.",
    ],
    faqs: [
      cost,
      ["Can you guarantee the first place on Google?", "No, and nobody honestly can. We improve the things that affect ranking and report what changes."],
      ["How soon will we see results?", "Paid campaigns can bring visits quickly. Search improvements usually build up over months."],
      ["What will you report?", "Where visitors come from, what they do and how many enquiries or orders follow."],
    ],
  },
  crm: {
    seoTitle: "Custom CRM Development",
    keywords: ["CRM development company India", "custom CRM software", "lead management system", "sales CRM"],
    heading: "A CRM shaped to your sales and service steps",
    overview: [
      "Leads in a notebook, follow-ups in someone's memory and orders in a spreadsheet are easy to lose. A CRM keeps each customer's history in one place and shows what has to happen next.",
      "Ready-made CRMs often ask you to change how you work. We build around your own stages, roles and reports, and keep the screens short enough that people actually fill them in.",
      "Existing contacts can be brought in, and the system can connect to your website forms and other tools.",
    ],
    faqs: [
      cost,
      ["Why not use a ready-made CRM?", "If one fits, use it. A custom CRM makes sense when your steps, fields or reports do not fit the ready ones."],
      ["Can we import our existing data?", "Yes. Spreadsheets and exports can usually be cleaned and imported."],
      ["Can different staff see different things?", "Yes. We set up roles so each person sees and changes only what they should."],
    ],
  },
  saas: {
    seoTitle: "SaaS Development Company",
    keywords: ["SaaS development company India", "SaaS product development", "MVP development", "subscription software"],
    heading: "From an idea to a product people can sign up for",
    overview: [
      "A software service needs more than its main feature: accounts, teams, permissions, billing, an admin view and a way to see how it is used. We plan these from the start so they do not have to be forced in later.",
      "We suggest releasing a small first version that solves one problem well, putting it in front of users, and growing from what they tell you.",
      "Because we run our own products, we think about updates, support and running costs as well as the build.",
    ],
    faqs: [
      cost,
      ["What should the first version include?", "Only what a user needs to get value once. We help you cut the list down."],
      ["Can you add subscriptions and billing?", "Yes. We integrate a payment provider that supports recurring payments for your market."],
      ["Do you help after launch?", "Yes. We stay for fixes, monitoring and new features."],
    ],
  },
  "custom-software": {
    seoTitle: "Custom Software Development",
    keywords: ["custom software development India", "business management software", "logistics software", "internal tools"],
    heading: "Software for the work that no ready product covers",
    overview: [
      "When a business runs on spreadsheets, messages and manual copying, mistakes and delays add up. Custom software puts those steps into one system that matches how the work is really done.",
      "We have built a transport management system for Falcon Logistics and a rental dashboard for RU Enterprises, covering shipments, vehicles, customers, payments and invoices.",
      "We start with the most painful step, replace it, and add the next, so your team is not asked to change everything at once.",
    ],
    faqs: [
      cost,
      ["Can it connect to the tools we already use?", "Often, yes. Tell us which tools and we check what they allow."],
      ["Who maintains the software?", "We can look after fixes and changes after it goes live."],
      ["How do we begin if the process is not written down?", "We go through a normal working day with you and write it down together."],
    ],
  },
};
