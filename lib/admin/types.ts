// Shapes of the records the admin panel keeps.
export const enquiryStatuses = ["new", "contacted", "won", "lost", "spam"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export type Enquiry = {
  id: string;
  createdAt: string;
  updatedAt: string;
  /** which form it came from */
  kind: "quote" | "general" | "contact";
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  /** page the visitor was on */
  page: string;
  status: EnquiryStatus;
  notes: string;
};

export const applicationStatuses = ["new", "shortlisted", "interview", "selected", "rejected"] as const;
export type ApplicationStatus = (typeof applicationStatuses)[number];

export type Application = {
  id: string;
  createdAt: string;
  updatedAt: string;
  role: string;
  roleTitle: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  college: string;
  qualification: string;
  skills: string;
  links: string;
  resumeLink: string;
  start: string;
  why: string;
  resume?: { name: string; stored: string; size: number };
  status: ApplicationStatus;
  /** our own score out of five, 0 when not rated */
  rating: number;
  notes: string;
};

export type Activity = { id: string; at: string; action: string; target: string };

export type Settings = {
  hiring: { jobsOpen: boolean; jobsNote: string; internshipsOpen: boolean };
  /** who gets the email for each enquiry or application; falls back to the site email */
  notifyEmail: string;
};

export type MediaFile = { name: string; size: number; type: string; uploadedAt: string };
