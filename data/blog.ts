// Articles on the blog.
export type Post = {
  slug: string; title: string; excerpt: string; category: string; tags: string[]; readingTime: number;
  publishedAt: string; seoTitle: string; seoDescription: string;
  /** article HTML, written by us */
  content: string;
};

export const posts: Post[] = [
  {
    slug: "how-to-describe-your-software-idea",
    title: "How to describe your software idea so it can be quoted",
    excerpt: "You do not need a specification. Five plain answers are enough to start a useful conversation.",
    category: "Business",
    tags: ["software requirements", "project brief", "quotation"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "How to Describe a Software Idea for a Quotation",
    seoDescription: "Five questions to answer before you ask for a software quotation, written for business owners who do not have a specification.",
    content: `
<p>Many people wait to ask for a quotation until they have a long document. You do not need one. A short, honest description of the problem is more useful than twenty pages of screens you have guessed at.</p>
<h2>Five things to write down</h2>
<h3>1. What happens today</h3>
<p>Describe the work as it is done now. Orders arrive on WhatsApp, someone copies them into a spreadsheet, and the totals are checked by hand at night. This shows where the time goes.</p>
<h3>2. What goes wrong</h3>
<p>Name the thing you are tired of: missed follow-ups, double bookings, stock that does not match, a website nobody can update.</p>
<h3>3. Who will use it</h3>
<p>Customers on their phones, staff at a desk and drivers on the road need different things. List each group and what they have to get done.</p>
<h3>4. What must work on the first day</h3>
<p>Pick the one or two jobs that make the project worth doing. Everything else can wait for a later version.</p>
<h3>5. What you already use</h3>
<p>Payment gateway, accounting software, a domain, an old database. These decide what the new software has to connect to.</p>
<h2>What not to worry about</h2>
<p>You do not have to choose a programming language, a database or a hosting company. If you have a preference, say so. If you do not, that is a decision for the people building it, and they should be able to explain it in plain words.</p>
<h2>Mention your limits</h2>
<p>A budget range and a date are not traps. They help decide what fits. A good answer may be a smaller first version that you can afford now and grow later.</p>
`,
  },
  {
    slug: "website-web-app-or-mobile-app",
    title: "Website, web app or mobile app: which one do you need?",
    excerpt: "They look alike on a phone screen and cost very different amounts to build and keep running.",
    category: "Technology",
    tags: ["website", "web app", "mobile app"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "Website, Web App or Mobile App: How to Choose",
    seoDescription: "A plain way to decide between a website, a web application and a mobile app, based on what your customers and staff need to do.",
    content: `
<p>Start with what a person has to do, not with the thing you would like to own.</p>
<h2>A website, when people need to find and trust you</h2>
<p>It explains what you sell, answers common questions and gives a way to get in touch. Visitors arrive from a search or a shared link, and nothing has to be installed.</p>
<h2>A web app, when people need to do work</h2>
<p>Bookings, dashboards, shipments, invoices and customer records belong here. People sign in from a browser, on a computer or a phone. One thing to update, and everyone has the new version.</p>
<h2>A mobile app, when the phone itself matters</h2>
<p>An app earns its place when people use it often, need it to work without a connection, or need the phone's features such as notifications, the camera, widgets or messages. Our AI Expense Tracker is an app because it reads bank alerts that are already on the phone, and works offline.</p>
<h2>A quick test</h2>
<ul>
<li>Will someone use it once or twice? Build for the web.</li>
<li>Will your own staff use it all day at desks? A web app.</li>
<li>Will people open it most days, away from a desk? Consider a mobile app.</li>
</ul>
<h2>You can start with one</h2>
<p>If the accounts and data live in one shared backend, a mobile app can be added to a web product later without starting again. That is a good reason to build the web version first and watch how people use it.</p>
`,
  },
  {
    slug: "what-goes-in-the-first-version",
    title: "What belongs in the first version",
    excerpt: "A first release is for finding out what is true. Here is how to decide what to leave out.",
    category: "Business",
    tags: ["MVP", "product planning", "SaaS"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "What to Include in the First Version of Your Product",
    seoDescription: "How to cut a feature list down to a first version that real people can use, so you learn before spending more.",
    content: `
<p>Every feature list is longer than it needs to be. That is normal. The work is choosing what has to be there so that one real person can get one real job done.</p>
<h2>Follow one person from start to finish</h2>
<p>Pick your most common user and write the steps they take. For a booking tool: find a time, book it, get a confirmation, turn up. Anything outside that line is a candidate for later.</p>
<h2>Do some things by hand</h2>
<p>If something happens rarely, a person can handle it for now. Refunds, unusual discounts and special reports often do not need a screen in the first release.</p>
<h2>Keep what is hard to add later</h2>
<ul>
<li>Sign-in and who is allowed to see what.</li>
<li>Safe handling of payments and personal details.</li>
<li>Data stored in a way you can export.</li>
</ul>
<h2>Decide how you will judge it</h2>
<p>Before launch, write down what you hope to see. People coming back, orders placed without a phone call, an hour saved each day. Without that, every opinion sounds equally right afterwards.</p>
<h2>Then listen</h2>
<p>The second version should come from what people did, not from the list you wrote before anyone had used it.</p>
`,
  },
  {
    slug: "before-you-publish-an-android-app",
    title: "Before you publish an Android app: what Google Play asks for",
    excerpt: "The code is only part of a release. Prepare these early and publishing will not hold you up.",
    category: "Mobile",
    tags: ["Google Play", "Android", "app publishing"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "Publishing an Android App: A Google Play Checklist",
    seoDescription: "What to prepare before publishing on Google Play: developer account, privacy policy, data safety form, content rating, listing and testing.",
    content: `
<p>A finished app can still wait weeks to appear in the store. These are the things to start while it is being built. Google changes its rules, so check the current Play Console help before you submit.</p>
<h2>A developer account in the right name</h2>
<p>Register it as yourself or your business, whichever should own the app. There is a one-time fee and identity checks. Keep access with the owner, not only with whoever writes the code.</p>
<h2>A privacy policy at a public address</h2>
<p>It should say what the app collects, why, who receives it and how someone can have it deleted. It has to match what the app really does.</p>
<h2>The forms</h2>
<ul>
<li><strong>Data safety:</strong> what is collected and shared, including by the libraries you use.</li>
<li><strong>Content rating:</strong> a questionnaire about what is inside.</li>
<li><strong>Audience and ads:</strong> who it is for, and whether it shows advertising. Apps for children have stricter rules.</li>
</ul>
<h2>Permissions you can explain</h2>
<p>Ask only for what a feature needs. Sensitive permissions, such as reading messages or location in the background, need a clear reason and may need approval.</p>
<h2>The listing</h2>
<p>An icon, a feature graphic, real screenshots, a short description and a full one. Write for someone deciding in a few seconds.</p>
<h2>Testing time</h2>
<p>Some new accounts must run a closed test with real testers before they can release to everyone. Plan for it in your schedule.</p>
`,
  },
  {
    slug: "expense-tracking-from-text-messages",
    title: "Tracking expenses from bank messages without handing over your bank",
    excerpt: "How our AI Expense Tracker builds a picture of your spending, and what stays on your phone.",
    category: "Technology",
    tags: ["expense tracker", "privacy", "UPI"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "SMS and UPI Expense Tracking With Privacy in Mind",
    seoDescription: "How AI Expense Tracker turns bank and UPI text messages into transactions on your phone, and what is sent out only if you use the assistant.",
    content: `
<p>Most people stop tracking expenses because typing each one in is tiresome. In India, much of the information is already on the phone: a text message arrives after nearly every bank or UPI payment.</p>
<h2>What the app does with it</h2>
<p>AI Expense Tracker reads those bank and UPI alerts on the device and turns each into a transaction. One-time passwords and promotions are skipped. You then see charts, categories, budgets, savings goals and subscriptions that keep coming back.</p>
<h2>No bank login</h2>
<p>You never link a bank account or share a banking password. Transactions and budgets are stored on your phone, the app works offline, and you can lock it with your fingerprint or face.</p>
<h2>The one time data leaves</h2>
<p>The assistant, Aria, is optional. If you use it with your own AI key, your question and selected spending categories go to the AI provider so it can answer. If you do not use it, tracking carries on as before.</p>
<h2>Questions to ask any money app</h2>
<ul>
<li>Does it need my bank password?</li>
<li>Where are my transactions stored?</li>
<li>What is sent away, to whom, and can I turn that off?</li>
<li>Can I take my data with me?</li>
</ul>
<p>For ours, you can export everything as CSV, and the source code is public on GitHub. Read the <a href="/privacy/ai-expense-tracker">app's privacy policy</a> for the full details.</p>
`,
  },
  {
    slug: "downloading-open-source-apps-safely",
    title: "How to download open-source apps without guessing",
    excerpt: "Free software is easy to find and easy to get from the wrong place. Go to the source.",
    category: "Technology",
    tags: ["open source", "GetFoss", "downloads"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "How to Download Open-Source Apps Safely",
    seoDescription: "Simple checks before installing free and open-source software, and why GetFoss links to the developer's own release.",
    content: `
<p>Search for a popular free app and you may find pages that look official and are not. The safest habit is simple: get the file from the people who make it.</p>
<h2>Checks before you install</h2>
<ul>
<li><strong>Find the project's own repository or website.</strong> Follow its links to the download.</li>
<li><strong>Look at recent activity.</strong> A release from this year says someone is still looking after it.</li>
<li><strong>Read the release notes and open issues.</strong> Problems are usually reported there first.</li>
<li><strong>Pick the right file</strong> for your system and processor.</li>
<li><strong>Be wary of extra installers</strong> or download managers the project never mentioned.</li>
</ul>
<p>Open source means the code can be read. It does not mean someone has checked it for you, so the usual care still applies.</p>
<h2>Why we built GetFoss</h2>
<p><a href="/products/getfoss">GetFoss</a> is our catalog of open-source apps for Android, iOS, Windows, macOS, Linux and the web. It hosts no files of its own. Each download comes straight from the developer's GitHub release, with its notes, and where a project publishes an install command you can copy it. No account is needed.</p>
`,
  },
  {
    slug: "where-ai-helps-a-small-business",
    title: "Where AI helps a small business, and where it should not decide",
    excerpt: "Use it to draft, sort and find. Keep a person on anything that is hard to undo.",
    category: "AI",
    tags: ["AI", "automation", "small business"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "Where AI Helps a Small Business",
    seoDescription: "Practical uses of AI for small businesses, the jobs to keep with a person, and how to try it without depending on one provider.",
    content: `
<p>The useful question is not whether to use AI. It is which repeated job takes time and is easy to check.</p>
<h2>Good places to start</h2>
<ul>
<li>Drafting replies to common questions, from your own information.</li>
<li>Summarising long messages or meeting notes.</li>
<li>Searching your documents in plain words.</li>
<li>Turning a sentence into a task or a reminder.</li>
</ul>
<h2>Keep a person in charge</h2>
<p>Refunds, prices, contracts, hiring and anything about health or money should not happen on an AI's word alone. Let it prepare, and let someone approve.</p>
<h2>Try one job first</h2>
<p>Run it beside the old way for a while. Note where it is wrong and how long checking takes. If checking takes as long as doing, it is not helping yet.</p>
<h2>Do not tie yourself to one model</h2>
<p>Models and prices change quickly. Build so that the provider can be swapped, and so that the product still works with AI switched off.</p>
<h2>Be clear about data</h2>
<p>Know what is sent to the provider, and do not send what you would not want stored outside your business.</p>
`,
  },
  {
    slug: "why-naazhi-lets-you-switch-ai-off",
    title: "Why Naazhi lets you switch the AI off",
    excerpt: "Our workspace for notes, tasks and journals has an assistant in it. Using it is your choice.",
    category: "AI",
    tags: ["Naazhi", "AI choice", "product design"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "Why Our Naazhi Workspace Makes AI Optional",
    seoDescription: "Naazhi keeps notes, tasks, journal, chat and calendar in one place, with an AI you can swap, connect your own account to, or switch off.",
    content: `
<p>A journal is a private thing. So is a list of what you have not done yet. When we put an assistant next to them in <a href="/products/naazhi">Naazhi</a>, we did not want it to be something you had to accept.</p>
<h2>Three choices</h2>
<ul>
<li>Use the built-in assistant.</li>
<li>Connect your own account with a model you prefer.</li>
<li>Switch AI off and keep the notes, to-dos, journal and calendar.</li>
</ul>
<h2>What it is for</h2>
<p>The assistant is there to save small steps. Write that you need to call someone on Friday and it can be saved to your to-do list. It asks before it acts.</p>
<h2>What stays yours</h2>
<p>Journal entries are visible only to you. A shared journal is something you start on purpose and invite people into.</p>
<h2>The idea behind it</h2>
<p>A tool for your day should still be a good tool without the newest technology in it. If the AI is useful, you will keep it on. If it is not, nothing else should break.</p>
`,
  },
  {
    slug: "signs-your-business-needs-a-crm",
    title: "Signs your spreadsheet should become a CRM",
    excerpt: "A spreadsheet is a fine start. These are the moments it stops being enough.",
    category: "Business",
    tags: ["CRM", "sales", "customer records"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "When to Move From a Spreadsheet to a CRM",
    seoDescription: "How to tell that customer follow-ups need a CRM, what the first one should do, and how to move without losing your records.",
    content: `
<p>There is nothing wrong with a spreadsheet while one person keeps it and remembers the rest. Trouble starts when the remembering has to be shared.</p>
<h2>Signs it is time</h2>
<ul>
<li>A customer asks about something and nobody knows who last spoke to them.</li>
<li>Follow-ups depend on someone's memory.</li>
<li>There are several copies of the same sheet.</li>
<li>You cannot say how many enquiries became sales last month.</li>
<li>Someone leaving would take the history with them.</li>
</ul>
<h2>What a first CRM needs to do</h2>
<p>One record for each customer. A history of calls, messages and quotes. A next step with a date and an owner. A simple view of where each enquiry stands. That is enough to begin.</p>
<h2>Fit it to how you work</h2>
<p>If your stages are the same as everyone's, a ready-made CRM may serve you well. If your work has its own steps, such as dispatch, measurements or approvals, building to fit can be worth it.</p>
<h2>Moving over</h2>
<p>Clean the sheet first: remove duplicates and agree what each column means. Move the active customers, and keep the old file to look things up.</p>
`,
  },
  {
    slug: "selling-made-to-measure-online",
    title: "Selling made-to-measure products online",
    excerpt: "When every order is different, the product page has to ask the right questions in the right order.",
    category: "Business",
    tags: ["e-commerce", "custom products", "online store"],
    readingTime: 1,
    publishedAt: "2026-12-08T09:00:00.000Z",
    seoTitle: "How to Sell Made-to-Measure Products Online",
    seoDescription: "What a store for custom products needs: guided choices, measurements, pricing by option and orders the workshop can read, with a shirt store as the example.",
    content: `
<p>A normal online shop asks which size and how many. A made-to-measure shop has to ask much more without tiring the buyer.</p>
<h2>One choice at a time</h2>
<p>For <a href="/projects/elephant-studio">Elephant Studio</a>, a store for made-to-measure shirts, buyers choose the sleeve, collar, buttons and shirt colour, then give their own measurements. Each step is small, and the order of the steps follows how a tailor would ask.</p>
<h2>Help with measurements</h2>
<p>Say which unit, show where to measure and check for numbers that cannot be right. A wrong measurement costs more than a slow checkout.</p>
<h2>Price what changes the cost</h2>
<p>The shop owner should be able to set prices by size and colour without calling a developer.</p>
<h2>Make the order readable</h2>
<p>The person making the item needs every choice on one page, in the same order each time.</p>
<h2>Agree the rules first</h2>
<p>Decide how returns and alterations work for something made for one person, and say so before payment.</p>
`,
  },
];

export const categoryColors: Record<string, string> = {
  Business: "#d95500", Technology: "#1b52c9", AI: "#0f8f7e", Mobile: "#4a2fd0",
};

export const postDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
