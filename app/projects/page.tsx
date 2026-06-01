import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse all design and development projects by Sandeep Chavhan.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "7rem", minHeight: "100dvh" }}>
        <ProjectsClient />
      </main>
      <Footer />
    </>
  );
}
