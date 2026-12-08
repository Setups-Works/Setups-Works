// Client work.
import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "elephant-studio",
    name: "Elephant Studio",
    color: "#f4e9dc",
    icon: "cart",
    kind: "E-commerce",
    summary: "An online store for made-to-measure shirts, where buyers choose the style, colours and fit before paying.",
    built: [
      { title: "Style and fit steps", text: "Sleeve, collar, button and shirt colour, then personal measurements." },
      { title: "Flexible pricing", text: "Prices set by size and colour from the admin side." },
      { title: "Checkout", text: "Razorpay payments, coupons and order history." },
    ],
    stack: ["Laravel", "PHP", "MySQL", "Razorpay"],
    url: "https://elephantstudio.shop",
  },
  {
    slug: "falcon-logistics",
    name: "Falcon Logistics",
    color: "#dfeaf7",
    icon: "send",
    kind: "Transport management system",
    summary: "One system for a logistics business to run shipments, money and invoices instead of doing it by hand.",
    built: [
      { title: "Shipments", text: "Create and follow each shipment through the workflow." },
      { title: "Finance and invoices", text: "Payments, advances, balances, expenses and two invoice types." },
      { title: "Access levels", text: "Three roles, each with its own permissions." },
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL"],
  },
  {
    slug: "ru-enterprises",
    name: "RU Enterprises",
    color: "#e6f2e4",
    icon: "wheel",
    kind: "Vehicle rental management",
    summary: "A dashboard for a rental business to dispatch vehicles, look after customers and see what is available.",
    built: [
      { title: "Fleet", text: "Vehicles and their availability at a glance." },
      { title: "Dispatch to delivery", text: "Each booking tracked from waiting to delivered." },
      { title: "Customers", text: "Customer and rental details kept together." },
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    slug: "naturesjoy-store",
    name: "Naturesjoy Store",
    color: "#f1f4d8",
    icon: "flask",
    kind: "Online store",
    summary: "A shop for handmade herbal soaps and personal care products.",
    built: [
      { title: "Storefront", text: "Product catalog and checkout on WooCommerce." },
      { title: "Custom plugin", text: "Store features beyond the standard setup." },
      { title: "Easy upkeep", text: "The owners manage products and orders themselves." },
    ],
    stack: ["WordPress", "WooCommerce", "PHP"],
    url: "https://naturesjoystore.com",
  },
  {
    slug: "dragon-ryu-arts-academy",
    name: "Dragon Ryu Arts Academy",
    color: "#fbe3e0",
    icon: "star",
    kind: "Website",
    summary: "A responsive website presenting a martial arts academy, its programmes and training life.",
    built: [
      { title: "Programmes", text: "What the academy teaches, laid out clearly." },
      { title: "Training life", text: "Activities and student experience." },
      { title: "Every screen", text: "Designed for phones as well as desktops." },
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    url: "https://dragonryuartsacademy.com",
  },
];
