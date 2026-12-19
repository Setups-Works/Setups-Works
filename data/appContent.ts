import type { StoreApp } from "@/types";

// Page copy and screenshots for each app, taken from its Google Play listing.
export type AppContent = {
  seoTitle: string;
  keywords: string[];
  /** schema.org application category */
  schemaCategory: string;
  heading: string;
  /** what is at the top of the screenshots, for the phone mockup */
  status?: "own" | "none";
  overview: string[];
  /** screenshot descriptions, in file order: /apps/shots/<slug>-<number>.webp */
  screens: [number | string, string][];
  faqs: [string, string][];
};

export const appContent: Record<string, AppContent> = {
  naazhi: {
    seoTitle: "Naazhi: Notes, To-do and Journal App with AI",
    keywords: ["Naazhi app", "notes and to-do app", "journal app Android", "planner with AI assistant", "all in one productivity app"],
    schemaCategory: "ProductivityApplication",
    status: "own",
    heading: "One calm place for your day",
    overview: [
      "Naazhi puts your notes, to-dos, journal, calendar and chat in one workspace, on your phone and on the web with the same account.",
      "Ask in plain words, such as a reminder to call someone on Friday, and it is saved to your to-do list. The AI is optional: use the built-in assistant, bring your own account or switch it off.",
      "Journals are private to you unless you start a shared one. You can also add home screen widgets and, if you want, connect Health Connect to see steps and sleep.",
    ],
    screens: [
      [1, "Home with today's tasks and journal"],
      [4, "Chat turning a sentence into a to-do"],
      [3, "Notes with pinning and search"],
      [2, "Journal entries with words and photos"],
      [6, "To-do with inbox, today and upcoming views"],
      [7, "Calendar with events and to-dos"],
      [5, "Health tab with steps and sleep"],
    ],
    faqs: [
      ["Do I have to use the AI?", "No. It is optional, and the assistant never acts without asking you first."],
      ["Does it work on the web too?", "Yes. Your phone and the web use the same account."],
      ["Is my journal private?", "Your entries are visible only to you. A shared journal is something you start and invite people to."],
      ["How is the AI paid for?", "Pay as you go: you top up what you use, with no surprise subscription."],
    ],
  },
  "ai-expense-tracker": {
    seoTitle: "AI Expense Tracker: SMS and UPI Budget App for Android",
    keywords: ["expense tracker app", "SMS expense tracker", "UPI expense tracker", "budget planner app India", "money manager Android"],
    schemaCategory: "FinanceApplication",
    heading: "An expense tracker that fills itself in",
    overview: [
      "AI Expense Tracker reads the bank and UPI text messages already on your phone and turns each one into a transaction, so you do not type your spending in by hand.",
      "You get a dashboard with charts and a calendar heatmap, category budgets, savings goals, subscription tracking and an assistant, Aria, that answers questions about your own money.",
      "You never link a bank account. Transactions and budgets are stored on your device, you can lock the app with your fingerprint or face, and you can export everything as CSV.",
    ],
    screens: [
      [1, "Dashboard with this month's income, expense, savings and insights"],
      [2, "Spending trend charts for the last 30 and 7 days with a calendar heatmap"],
      [3, "Aria, the money assistant, answering questions about spending"],
      [6, "Monthly and category budgets with investments and subscriptions"],
      [4, "Quick add menu for an expense, income or SMS import"],
      [7, "Adding an expense with category and payment method"],
    ],
    faqs: [
      ["Do I need to connect my bank account?", "No. The app reads the bank and UPI messages you already receive on your phone."],
      ["Where is my data kept?", "Transactions, budgets and insights are stored on your device. The assistant uses your own AI key."],
      ["Can I add cash spending?", "Yes. Quick add lets you enter an expense or income yourself, including cash."],
      ["Can I take my data out?", "Yes, you can export it as a CSV file."],
    ],
  },
  getfoss: {
    seoTitle: "GetFoss: Free and Open-Source App Store for Android",
    keywords: ["GetFoss", "open source apps", "FOSS app store Android", "download open source apps", "GitHub releases app store"],
    schemaCategory: "UtilitiesApplication",
    status: "none",
    heading: "Free and open-source apps, in one store",
    overview: [
      "GetFoss is a catalog of free and open-source apps for Android, iOS, Windows, macOS, Linux and the web, refreshed every day.",
      "It hosts no files. Every download comes straight from the developer's own GitHub release, with its release notes, so you always get the real thing.",
      "Browse editor's picks and categories, search beyond the catalog, and copy the install command a project publishes. No account is needed.",
    ],
    screens: [
      [1, "Discover with editor's picks and apps by platform"],
      [2, "Browsing categories"],
      [3, "An app page with its download and details"],
    ],
    faqs: [
      ["Does GetFoss host the apps?", "No. Each download is the developer's own release on GitHub."],
      ["Do I need an account?", "No. You can browse and download without signing up."],
      ["Is GetFoss open source?", "Yes. It is MIT licensed and the source is on GitHub."],
      ["Can I list my app?", "Eligible projects appear automatically, and anyone can request a listing."],
    ],
  },
  "openwidget-ai": {
    seoTitle: "OpenWidget AI: Build Your Own Android Widgets with AI",
    keywords: ["OpenWidget AI", "AI widget maker", "custom Android widgets", "home screen widget builder", "open source widget app"],
    schemaCategory: "UtilitiesApplication",
    status: "none",
    heading: "Describe a widget and it appears",
    overview: [
      "OpenWidget AI lets you describe a widget in plain words, such as a countdown to your exam with a checklist, and builds it for you. Pin it to your Android home screen when it looks right.",
      "Widgets are saved as safe JSON, not code, so a prompt can never run anything on your phone. Free templates need no AI call at all, and the app also has a chat assistant.",
      "There is no login and no account. Use the free plan, upgrade to Pro, top up credits, or bring your own OpenAI, Anthropic or Groq key. The app is open source.",
    ],
    screens: [
      [1, "Creating a widget by describing it"],
      [2, "My widgets, ready to pin to the home screen"],
      [3, "Free templates to start from"],
      [4, "Chat assistant in the same app"],
      [5, "Settings and plans"],
    ],
    faqs: [
      ["Do I need an account?", "No. Each install gets an anonymous device ID, so there is nothing to sign up for."],
      ["Can a widget run harmful code?", "No. Widgets are JSON that the app draws with native components, so a prompt cannot run code."],
      ["Can I use my own AI key?", "Yes. Add an OpenAI, Anthropic or Groq key for unlimited use."],
      ["Is it open source?", "Yes. The source is on GitHub under the MIT licence."],
    ],
  },
  "kids-word-puzzle": {
    seoTitle: "Kids Word Puzzle: Spelling and Vocabulary Game for Android",
    keywords: ["kids word puzzle", "spelling game for kids", "vocabulary game for children", "preschool word game", "offline kids game"],
    schemaCategory: "GameApplication",
    status: "none",
    heading: "A spelling game children can play on their own",
    overview: [
      "Kids Word Puzzle shows a small grid of wooden letter tiles. The child swipes across them, in any direction, to make the hidden word.",
      "There are five modes with twenty levels each, from Learner upwards, so the words and grids can grow with the child.",
      "It is made for preschool, kindergarten and young learners, and it plays without an internet connection.",
    ],
    screens: [
      [3, "A level with four letter tiles to swipe into a word"],
      [4, "Help screen showing how to swipe letters in any direction"],
      [2, "Five modes from Learner to Brilliant, with progress in each"],
      [1, "Level list in Learner mode with completed levels marked"],
    ],
    faqs: [
      ["What age is it for?", "It is aimed at preschool and kindergarten children and other young learners."],
      ["Does it need the internet?", "No. It can be played offline."],
      ["How do you play?", "Swipe across the letters to make a word. You can go up, down, left, right or diagonally."],
      ["What if my child gets stuck?", "Each level has help and hint buttons under the letters."],
    ],
  },
  "ultimate-maths-quiz": {
    seoTitle: "Ultimate Maths Quiz: Maths Practice App for Students",
    keywords: ["maths quiz app", "maths practice app for students", "times tables app", "maths worksheet maker", "maths duel game"],
    schemaCategory: "EducationalApplication",
    heading: "Maths practice that feels like a game",
    overview: [
      "Ultimate Maths Quiz covers addition, subtraction, multiplication and division through to percentages, decimals, fractions, factorials and mixed operations.",
      "Practise with multiple choice, typed answers, true or false, find the missing number or a two player duel, and learn the tables first if you need to.",
      "It suits students from Grade 1 to 10, teachers who want printable worksheets, and adults who like to keep their arithmetic sharp.",
    ],
    screens: [
      [1, "Topic menu with learn table, quiz modes and duel"],
      [5, "A question with four answer choices"],
      [4, "Learn Table screen showing the addition tables"],
      [2, "Thirty addition levels in multiple choice mode"],
      [3, "Levels in true or false mode"],
      [6, "Levels in typed answer mode"],
    ],
    faqs: [
      ["Which topics are covered?", "Addition, subtraction, multiplication, division, percentages, decimals, fractions, factorials, mixed operations and more."],
      ["Who is it for?", "Students from Grade 1 to 10, their teachers and parents, and adults who want practice."],
      ["Can I print worksheets?", "Yes. It can export worksheets as PDF files, with or without answers."],
      ["Can I make it easier or harder?", "Yes, there are Easy, Medium and Hard settings."],
    ],
  },
};

// Naazhi's store images are posters, so the phone screen was cut out of each
export const screenSrc = (slug: string, n: number | string) =>
  typeof n === "string" ? n : slug === "naazhi" ? `/apps/shots/naazhi-screen-${n}.jpg` : `/apps/shots/${slug}-${n}.webp`;

type AppText = { slug: string; name: string; category: string; summary: string; page?: StoreApp["page"] };

/** The page text for an app: what was set in the admin, else the written guide, else a plain page built from the app's own text. */
export const appContentOf = (a: AppText): AppContent => {
  const base = appContent[a.slug] ?? { seoTitle: `${a.name}: ${a.category} app`, keywords: [a.name], schemaCategory: "Application", heading: a.name, overview: [a.summary], screens: [], faqs: [] };
  const p = a.page;
  if (!p) return base;
  return {
    ...base,
    seoTitle: p.seoTitle || base.seoTitle,
    heading: p.heading || base.heading,
    overview: p.overview?.length ? p.overview : base.overview,
    screens: p.screens ?? base.screens,
    faqs: p.faqs ?? base.faqs,
  };
};

/** What the admin editor starts from: the page as it is now, with every screenshot as an image address. */
export const appPageForEditing = (a: AppText): NonNullable<StoreApp["page"]> => {
  const c = appContentOf(a);
  return { seoTitle: c.seoTitle, heading: c.heading, overview: c.overview, screens: c.screens.map(([n, alt]) => [screenSrc(a.slug, n), alt]), faqs: c.faqs };
};
