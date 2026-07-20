import type { Metadata } from "next";
import { ProjectPage } from "../components/ProjectPage";
import { getProject } from "../projects";

const project = getProject("farmerapp");

export const metadata: Metadata = {
  title: project.metaTitle,
  description: project.metaDescription,
  openGraph: {
    title: project.metaTitle,
    description: project.metaDescription,
    type: "website",
    images: [project.image],
  },
};

export default function FarmerAppPage() {
  return <ProjectPage project={project} />;
}
