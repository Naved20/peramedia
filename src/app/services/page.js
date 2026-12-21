import ServicesExperience from "@/components/ServicesExperience";
import StructuredData from "@/components/StructuredData";
import { buildBreadcrumbSchema, buildFaqSchema, SITE_URL } from "@/lib/seoData";

export const metadata = {
  title: "Services — Web Development, 3D Motion, WhatsApp & Instagram Automation",
  description:
    "Hire Peramedia for custom web development, 3D interactive websites, WhatsApp Business Cloud API bots, Instagram DM growth funnels, business automation, and applied AI.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Peramedia Services — Web, 3D Studio, Insta, WhatsApp & AI",
    description:
      "Full-stack web apps, 60fps 3D motion, automated Instagram & WhatsApp pipelines, and custom AI systems.",
    url: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          buildFaqSchema(),
        ]}
      />
      <ServicesExperience />
    </>
  );
}
