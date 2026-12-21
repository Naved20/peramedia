import { Geist, Geist_Mono } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
  seoKeywords,
  SITE_URL,
} from "@/lib/seoData";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Peramedia — 3D Web Development, Automation & AI Studio",
    template: "%s | Peramedia",
  },
  description:
    "Peramedia is a 3D & digital product studio building custom web applications, interactive 3D websites, WhatsApp Business automation, Instagram DM funnels, and applied AI tools.",
  keywords: seoKeywords,
  authors: [{ name: "Peramedia", url: SITE_URL }],
  creator: "Peramedia",
  publisher: "Peramedia",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png" },
    ],
  },
  openGraph: {
    title: "Peramedia — 3D Web Development, Automation & AI Studio",
    description:
      "Custom web applications, 3D motion experiences, WhatsApp & Instagram automation, and applied AI systems for ambitious businesses.",
    url: SITE_URL,
    siteName: "Peramedia",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Peramedia Studio Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Peramedia — 3D Web Development, Automation & AI Studio",
    description:
      "Custom web apps, 3D motion websites, WhatsApp Business bots, Instagram DM funnels, and AI systems.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <StructuredData
          data={[
            buildOrganizationSchema(),
            buildWebsiteSchema(),
            buildFaqSchema(),
          ]}
        />
        {children}
      </body>
    </html>
  );
}
