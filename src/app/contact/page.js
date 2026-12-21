import ContactExperience from "@/components/ContactExperience";
import StructuredData from "@/components/StructuredData";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seoData";

export const metadata = {
  title: "Contact Peramedia — WhatsApp (+91 88785 02349) & Quick Inquiry",
  description:
    "Reach Peramedia directly on WhatsApp at +91 88785 02349, email peramidea0@gmail.com, or submit a quick inquiry for web development, 3D websites, or automation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Peramedia — Start Your Project Today",
    description:
      "Instant WhatsApp chat (+91 88785 02349), direct studio email, and a 60-second inquiry form.",
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <ContactExperience />
    </>
  );
}
