import { email } from "./site";

export type Policy = {
  title: string; path: string; updated: string; intro: string;
  /** each section: heading, then paragraphs; a paragraph that is a list becomes bullets */
  sections: [string, ...(string | string[])[]][];
};

const updated = "8 December 2026";
const contact: Policy["sections"][number] = ["Contact", `Questions about this page? Email ${email}.`];

export const policies = {
  privacy: {
    title: "Privacy Policy", path: "/privacy", updated,
    intro: "This explains what Setups Works collects through this website and our client work, why, and what you can ask us to do with it.",
    sections: [
      ["What this website collects", "This website has no accounts, no advertising and no analytics of its own. The enquiry forms do not send anything to a server: they open your email app with your message, and nothing reaches us until you send it.", "The company that hosts the website may keep ordinary server logs, such as your IP address and the page requested, to run and protect the service."],
      ["What you send us", "When you email or call us we receive your name, contact details and whatever you write. In client projects we also handle the material you give us to do the work."],
      ["How we use it", "To reply, to prepare quotations, to deliver and support your project and to meet legal duties. We do not sell personal data."],
      ["Sharing", "We share it only with the services we need to do the work, such as email and hosting providers, or when the law requires it."],
      ["How long we keep it", "Only as long as we need it for your enquiry or project and for legal records. You can ask us to delete it."],
      ["Our apps and products", "Each app and product handles data in its own way. See its store listing or its own policy; AI Expense Tracker has a separate policy on this website."],
      ["Your rights", `You can ask to see, correct or delete your personal data by emailing ${email}.`],
      contact,
    ],
  },
  terms: {
    title: "Terms of Service", path: "/terms", updated,
    intro: "By using the Setups Works website and services you agree to these terms.",
    sections: [
      ["Using this website", "Use it lawfully. Do not disrupt it or try to get into systems you have not been given access to."],
      ["Intellectual property", "The text, graphics, logos and code on this website belong to Setups Works unless stated otherwise. In client projects, ownership passes to you on final payment, as set out in your project agreement."],
      ["Project work", "Scope, timelines, payment and deliverables are set out in a written agreement for each project, agreed before work starts. Where it differs from this page, the agreement applies."],
      ["Our products and apps", "Our products and apps may have their own terms. Open-source projects are covered by the licence published with their code."],
      ["Liability", "The website is provided as it is. As far as the law allows, Setups Works is not liable for indirect or consequential loss from using it."],
      ["Changes", "We may update these terms. The date at the top shows the latest version."],
      contact,
    ],
  },
  cookies: {
    title: "Cookie Policy", path: "/cookies", updated,
    intro: "A cookie is a small file a website can keep in your browser.",
    sections: [
      ["Cookies on this website", "This website does not set cookies of its own and does not use analytics or advertising cookies."],
      ["Other websites", "Links to Google Play, GitHub and our products take you to sites with their own cookie rules."],
      ["Your browser", "You can block or delete cookies in your browser settings at any time."],
      ["If this changes", "If we add analytics or advertising, we will update this page first."],
      contact,
    ],
  },
  refund: {
    title: "Refunds and Cancellation", path: "/refund-policy", updated,
    intro: "How payments, cancellations and refunds work for our services and apps.",
    sections: [
      ["Project work", "Payment stages, cancellation and any refund are written into the agreement for your project before work starts. Please read that part before you sign, and ask us about anything unclear."],
      ["Cancelling a project", `To cancel, email ${email} with your project name. We will confirm what has been completed and what is owed or returnable under your agreement.`],
      ["Purchases in apps", "Purchases made through Google Play follow Google Play's refund rules. For anything else bought inside one of our products, email us with the details."],
      contact,
    ],
  },
  expenseTracker: {
    title: "AI Expense Tracker Privacy Policy", path: "/privacy/ai-expense-tracker", updated: "27 June 2026",
    intro: "This policy covers the AI Expense Tracker app, created by Setups Works and developed by Nitheesh Rajendran. The app is an offline-first personal finance manager that records expenses automatically.",
    sections: [
      ["SMS permissions", "To record expenses automatically, the app asks to read and receive SMS messages (READ_SMS and RECEIVE_SMS).", ["It scans incoming messages to find debit, credit, transaction and balance notices from your financial institutions.", "All SMS parsing happens entirely on your device.", "Messages, transactions and financial logs are stored in a local database on your device. We do not collect, upload or share them with any external server or third party.", "It ignores one-time passwords, promotional alerts and personal chats."]],
      ["Financial information", "Records, budgets, savings goals and subscriptions are kept on your device. We have no servers that store your account details, balances or transactions. Deleting the app permanently deletes them."],
      ["AI assistant (Aria)", "Aria is optional. To use it you can provide your own Groq API key, which is kept in your device's encrypted storage. Your prompts and selected spending categories are sent directly to Groq for processing, without personal identifiers such as names or account numbers."],
      ["Advertising", "The app uses Google AdMob to show ads. Google may collect your advertising identifier, device details and IP address. You can control ad personalisation in your device settings, and read Google's privacy policy at https://policies.google.com/privacy."],
      ["Keeping and deleting data", "You can delete your data at any time by clearing the app's storage or uninstalling it. No account is needed, so we hold no user accounts."],
      ["Children", "The app is not directed at children under 13, and we do not knowingly collect their personal information."],
      ["Changes", "We may update this policy. The date at the top shows the latest version."],
      contact,
    ],
  },
} satisfies Record<string, Policy>;
