import { prisma, deserializeTags } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ArrowLeft, Calendar, Tag, ExternalLink } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = deserializeTags(await prisma.project.findUnique({ where: { slug } }));
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
    openGraph: { images: project.coverImage ? [project.coverImage] : [] },
  };
}

export async function generateStaticParams() {
  try {
    const projects = await prisma.project.findMany({ where: { published: true }, select: { slug: true } });
    return projects.map((p: { slug: string }) => ({ slug: p.slug }));
  } catch (error) {
    console.warn("Failed to fetch projects for static params at build time (database offline):", error);
    return [];
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const rawProject = await prisma.project.findUnique({ where: { slug, published: true } });
  if (!rawProject) notFound();
  const project = deserializeTags(rawProject);



  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "7rem", minHeight: "100dvh" }}>
        <div className="container-tight section-padding" style={{ paddingTop: "2rem" }}>
          <Link href="/projects" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--color-text-muted)", textDecoration: "none", marginBottom: "2.5rem" }}>
            <ArrowLeft size={16} /> Back to projects
          </Link>

          <div style={{ maxWidth: "760px", marginBottom: "3rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
              {project.tags.map((tag: string) => <span key={tag} className="skill-pill"><Tag size={11} /> {tag}</span>)}
            </div>
            <h1 className="heading-lg" style={{ marginBottom: "1rem" }}>{project.title}</h1>
            <p style={{ color: "var(--color-text-secondary)", fontSize: "1.125rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>{project.description}</p>
            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.85rem", color: "var(--color-text-muted)" }}>
                <Calendar size={14} /> {formatDate(project.createdAt)}
              </span>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}>Live Site <ExternalLink size={14} /></a>}
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: "0.5rem 1.25rem", fontSize: "0.875rem" }}><GithubIcon size={14} /> Source</a>}
            </div>
          </div>

          {project.coverImage && (
            <div style={{ position: "relative", height: "clamp(300px, 50vw, 560px)", borderRadius: "20px", overflow: "hidden", marginBottom: "4rem" }}>
              <Image src={project.coverImage} alt={project.title} fill style={{ objectFit: "cover" }} priority />
            </div>
          )}

          <div style={{ maxWidth: "720px" }}>
            <div className="prose-portfolio" dangerouslySetInnerHTML={{ __html: project.content }} />
          </div>


        </div>
      </main>
      <Footer />
      <style>{`
        .related-card {
          transition: transform 0.2s ease-out !important;
        }
        .related-card:hover {
          transform: translateY(-4px) !important;
          border-color: var(--color-accent) !important;
        }
        @media (max-width: 768px) {
          .related-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
