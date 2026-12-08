// Real work behind each service. Only list work that actually involved that service.
export const serviceWork: Record<string, { clients?: string[]; own?: string[] }> = {
  "web-development": { clients: ["elephant-studio", "dragon-ryu-arts-academy", "naturesjoy-store", "falcon-logistics"] },
  "mobile-app-development": { own: ["naazhi", "ai-expense-tracker"] },
  ai: { own: ["naazhi", "ai-expense-tracker"] },
  "ui-ux-design": { clients: ["dragon-ryu-arts-academy", "elephant-studio"] },
  "e-commerce": { clients: ["elephant-studio", "naturesjoy-store"] },
  "digital-marketing": { own: ["growth"] },
  crm: { clients: ["ru-enterprises", "falcon-logistics"] },
  saas: { own: ["growth", "lab"] },
  "custom-software": { clients: ["falcon-logistics", "ru-enterprises"] },
};
