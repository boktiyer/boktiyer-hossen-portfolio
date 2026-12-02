import { siteConfig } from "./site";

/**
 * ============================================================
 *  YOUR PROJECTS
 *  To add a project, copy the example at the bottom, remove the
 *  // at the start of each line and change the values.
 *  Screenshots (optional) go in /public/images/projects/ and
 *  `image` is its path, e.g. "/images/projects/my-project.png".
 * ============================================================
 */

export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  image?: string;
  /** Small label shown on the screenshot, e.g. "Team Project" */
  badge?: string;
};

export const projects: Project[] = [
  {
    title: "Chatgaiya Bhoj — Restaurant Website",
    description:
      "A website for a Chattogram restaurant serving mezbani, kala bhuna, kacchi, burgers and fried chicken. It has an online menu with a cart and ordering, table booking, a user account, an installable app, and a bilingual (Bangla and English) interface.",
    tags: ["Restaurant", "Online Ordering", "Table Booking", "PWA", "Bilingual UI", "Vercel"],
    liveUrl: "https://chatgaiya-bhoj.vercel.app/",
    image: "/images/projects/chatgaiya-bhoj.png",
  },
  {
    title: "Fresh Karnaphuli Market — Online Grocery Store",
    description:
      "An online grocery store in Chattogram for fresh fruits, vegetables, fish, meat and milk. It has a shop with categories, timed offers, a cart and account, home delivery, cash on delivery or bKash/Nagad payment, an installable app, and a bilingual (Bangla and English) interface.",
    tags: ["E-commerce", "Grocery", "PWA", "Bilingual UI", "Vercel"],
    liveUrl: "https://fresh-karnaphuli-market.vercel.app/",
    image: "/images/projects/fresh-karnaphuli-market.png",
  },
  {
    title: "Alpa Zone BD — E-commerce Website",
    description:
      "An online fashion store for men's, women's and baby clothing and accessories. It has product search, category pages, a wishlist and cart, order tracking, cash on delivery, an admin panel, and a bilingual (English and Bangla) interface.",
    tags: ["E-commerce", "Admin Panel", "Responsive Design", "Bilingual UI", "Vercel"],
    liveUrl: "https://alpa-zone-bd.vercel.app/",
    image: "/images/projects/alpa-zone-bd.png",
  },
  {
    title: "Weather App — Live Forecast Dashboard",
    description:
      "A fast, modern weather dashboard with live conditions, hourly and 7-day forecasts, UV index, wind, sunrise and sunset for any city. It has city search, current-location lookup, °C/°F switching, light and dark themes, and a bilingual (English and Bangla) interface.",
    tags: ["React", "Tailwind CSS", "Open-Meteo API", "Bilingual UI", "Vercel"],
    liveUrl: "https://boktiyer-weather.vercel.app/",
    image: "/images/projects/weather-app.png",
  },
  {
    title: "Shamim's English — Coaching Website",
    description:
      "A website for Shamim Sir's English coaching for HSC 1st Year, HSC 2nd Year and university admission students. It has course and book listings, a teacher profile, student login and registration, and a bilingual (English and Bangla) design.",
    tags: ["Responsive Design", "Bilingual UI", "Auth Pages", "Vercel"],
    liveUrl: "https://shamims-english.vercel.app/",
    image: "/images/projects/shamims-english.png",
  },
  {
    title: "Heritage Modern — Restaurant Website",
    description:
      "A multi-page website for a Bangladeshi restaurant with Home, Menu, About, Contact and Book a Table pages, a dish cart with checkout, a signature dishes slider and guest reviews.",
    tags: ["React", "React Router", "Tailwind CSS", "Swiper", "Vite"],
    liveUrl: "https://heritage-modern-seven.vercel.app/",
    image: "/images/projects/heritage-modern.webp",
    badge: "Team Project · Creative IT Institute",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "This website! A fully responsive portfolio built with the Next.js App Router, TypeScript, Tailwind CSS and Framer Motion — with smooth animations, SEO metadata and a validated contact form.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "/",
    codeUrl: siteConfig.repoUrl,
  },
  // {
  //   title: "My Next Project",
  //   description: "What it does and what you learned building it.",
  //   tags: ["HTML5", "CSS3", "JavaScript"],
  //   liveUrl: "https://my-project.vercel.app",
  //   codeUrl: "https://github.com/your-username/my-project",
  //   image: "/images/projects/my-project.png",
  // },
];
