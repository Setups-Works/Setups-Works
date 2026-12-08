// Words for the Start a project page.
import { services } from "@/data/services";

export const promises = [
  "Your message goes straight to the people who build.",
  `${services.length} services under one roof, from design to launch.`,
  "We make our own products, so we know what launching takes.",
  "Not sure what you need? Describe the problem and we will help.",
];

export const startFaqs: [string, string][] = [
  ["What should I write in the message?", "What you do, what is not working or missing today, and who will use the thing you want built. A few lines are enough."],
  ["How much will it cost?", "It depends on what has to be built. Pick the budget range closest to yours, and we will say what fits inside it."],
  ["I only have a rough idea. Can I still write?", "Yes. Choose “Not sure yet”. Working out what to build is part of the job."],
  ["What can you build?", `${services.map((s) => s.name).join(", ")}.`],
  ["Does this form store my details?", "No. It opens your own email app with the message filled in, and nothing is sent until you press send."],
];
