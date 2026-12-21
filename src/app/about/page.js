import AboutExperience from "@/components/AboutExperience";
import StructuredData from "@/components/StructuredData";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/seoData";

export const metadata = {
  title: "About Peramedia (Est. 2021) — 3D & Digital Product Studio",
  description:
    "Founded in 2021 in Bengaluru, India, Peramedia is an independent 3D and software studio that has shipped FieldDesk HRMS, Presence AI, Enterprise RAG, NEURALIB, and Thanks Giving.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Peramedia (Est. 2021) — 3D & Digital Product Studio",
    description:
      "Founded in 2021. Five shipped platforms across Enterprise SaaS, Computer Vision, RAG AI, and Web Apps.",
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <AboutExperience />
    </>
  );
}
