import ProcessExperience from "@/components/ProcessExperience";
import StructuredData from "@/components/StructuredData";
import {
  buildBreadcrumbSchema,
  buildProcessHowToSchema,
  SITE_URL,
} from "@/lib/seoData";

export const metadata = {
  title: "Process — How Peramedia Ships Custom Software & 3D Websites",
  description:
    "Discover, Design, Build, and Launch: Peramedia's transparent weekly sprint process with live Thursday staging demos and 100% code ownership.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "Peramedia Process — Zero Black Box Weekly Sprints",
    description:
      "Four sharp phases from 45-min discovery to 99+ Lighthouse production launch.",
    url: `${SITE_URL}/process`,
  },
};

export default function ProcessPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Process", path: "/process" },
          ]),
          buildProcessHowToSchema(),
        ]}
      />
      <ProcessExperience />
    </>
  );
}
