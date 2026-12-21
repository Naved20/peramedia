import { studioInfo, studioServicesCatalog } from "@/lib/studioData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://peramedia.in"
).replace(/\/+$/, "");

export const seoKeywords = [
  "Peramedia",
  "Peramedia Studio",
  "3D web development studio India",
  "custom web application development",
  "3D interactive website design",
  "WhatsApp Business automation India",
  "custom AI chatbot development",
  "website chatbot agency India",
  "Instagram DM automation agency",
  "business workflow automation",
  "AI RAG assistant development",
  "computer vision face attendance SaaS",
  "Next.js React studio Bengaluru",
  "custom software studio India",
];

export const aeoFaqs = [
  {
    question: "What services does Peramedia provide?",
    answer:
      "Peramedia is a 3D and digital product studio founded in 2021 in Bengaluru, India. We build custom full-stack web applications, interactive 3D motion websites, custom AI chatbots for websites and WhatsApp, Instagram growth and auto-DM funnels, end-to-end business workflow automation, and applied AI systems including RAG knowledge assistants and computer vision.",
  },
  {
    question: "Can Peramedia automate WhatsApp Business and Instagram DMs together?",
    answer:
      "Yes. Peramedia builds connected social-to-sales pipelines where Instagram Reel comments, Story replies, or ad clicks trigger instant automated DMs and route qualified leads directly into WhatsApp booking confirmations, PDF quotes, and CRM dashboards 24/7.",
  },
  {
    question: "Does Peramedia build 3D interactive websites with custom animations and audio?",
    answer:
      "Yes. As a 3D digital studio, Peramedia crafts 60fps spatial fly-throughs, interactive 3D product and art showcases, liquid cursors, particle disintegration effects, genie scroll choreography, and Web Audio API motion feedback without sacrificing page speed.",
  },
  {
    question: "How long does it take Peramedia to build and launch a project?",
    answer:
      "Most focused automation or 3D landing experiences ship in 1 to 3 weeks. Full-stack custom web applications, SaaS platforms, or AI systems typically launch in 3 to 6 weeks with live weekly staging demos every Thursday.",
  },
  {
    question: "How can I contact Peramedia to start a project?",
    answer:
      "You can message Peramedia directly on WhatsApp at +91 88785 02349, email peramidea0@gmail.com, or submit a quick inquiry on the Peramedia Contact page with your phone number and query.",
  },
];

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: "Peramedia",
    alternateName: ["Peramedia Studio", "Peramedia 3D Studio"],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    foundingDate: "2021",
    description:
      "Peramedia is an independent 3D and digital product studio in Bengaluru, India building custom web applications, interactive 3D websites, WhatsApp Business automation, Instagram DM funnels, and applied AI systems.",
    email: studioInfo.email,
    telephone: "+918878502349",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "KA",
      addressCountry: "IN",
    },
    areaServed: ["IN", "US", "Global"],
    sameAs: [studioInfo.github, studioInfo.linkedin].filter(Boolean),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+918878502349",
        contactType: "sales",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        email: studioInfo.email,
        contactType: "customer support",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Peramedia Digital & 3D Studio Services",
      itemListElement: studioServicesCatalog.map((service, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: "Global",
        },
      })),
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Peramedia",
    description:
      "Custom web development, 3D motion websites, WhatsApp & Instagram automation, and applied AI tools.",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildFaqSchema(items = aeoFaqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  };
}

export function buildProcessHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How Peramedia Designs, Builds, and Launches Custom Software",
    description:
      "Peramedia's transparent four-phase sprint process from workflow audit to live production deployment.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Discover",
        text: "Audit existing spreadsheets, WhatsApp threads, and manual bottlenecks in a 45-minute walkthrough to produce a 1-page technical blueprint.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Design",
        text: "Design live, clickable browser prototypes, design tokens, and 3D motion specifications.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Build",
        text: "Engineer full-stack frontend, backend, database, AI pipelines, and WhatsApp/Instagram automations with weekly Thursday staging demos.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Launch",
        text: "Deploy to production with 99+ Lighthouse performance, security checks, team onboarding, and ongoing evolution.",
      },
    ],
  };
}
