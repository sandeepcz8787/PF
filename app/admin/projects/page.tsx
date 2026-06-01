"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Eye, EyeOff, Star, Loader2 } from "lucide-react";
import { useAllProjects, useDeleteProject, useUpdateProject } from "@/hooks/useProjects";
import toast from "react-hot-toast";
import type { Project } from "@/types";

export default function AdminProjectsPage() {
  const { data: projects = [], isLoading } = useAllProjects();
  const { mutateAsync: deleteProject } = useDeleteProject();
  const { mutateAsync: updateProject } = useUpdateProject();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    try {
      await deleteProject(id);
      toast.success("Project deleted.");
    } catch {
      toast.error("Failed to delete project.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleTogglePublished = async (p: Project) => {
    try {
      await updateProject({ id: p.id, data: { published: !p.published } });
      toast.success(`Project ${!p.published ? "published" : "unpublished"}.`);
    } catch {
      toast.error("Failed to update project.");
    }
  };

  const handleToggleFeatured = async (p: Project) => {
    try {
      await updateProject({ id: p.id, data: { featured: !p.featured } });
      toast.success(`Project ${!p.featured ? "featured" : "unfeatured"}.`);
    } catch {
      toast.error("Failed to update project.");
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>Projects</h1>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{projects.length} total projects</p>
        </div>
        <Link href="/admin/projects/new" className="btn-primary" id="admin-new-project-btn">
          <Plus size={16} /> New Project
        </Link>
      </div>

      {isLoading ? (
        <div style={{ display: "flex", justifyContent: "center", padding: "4rem" }}>
          <Loader2 size={24} style={{ color: "var(--color-accent)", animation: "spin 1s linear infinite" }} />
        </div>
      ) : (
        <div className="card" style={{ overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                {["Title", "Tags", "Status", "Featured", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "0.875rem 1.25rem", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--color-border)", transition: "background 0.15s ease" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ fontWeight: 500, color: "var(--color-text-primary)", fontSize: "0.9375rem" }}>{p.title}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>/projects/{p.slug}</div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                      {p.tags.slice(0, 3).map((t) => <span key={t} className="skill-pill" style={{ fontSize: "0.7rem" }}>{t}</span>)}
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <button
                      onClick={() => handleTogglePublished(p)}
                      style={{
                        display: "flex", alignItems: "center", gap: "0.375rem",
                        padding: "0.3rem 0.75rem", borderRadius: "100px", border: "none", cursor: "pointer",
                        background: p.published ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)",
                        color: p.published ? "#34d399" : "var(--color-text-muted)",
                        fontSize: "0.8rem", fontWeight: 500,
                      }}
                    >
                      {p.published ? <Eye size={13} /> : <EyeOff size={13} />}
                      {p.published ? "Live" : "Draft"}
                    </button>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <button
                      onClick={() => handleToggleFeatured(p)}
                      style={{
                        background: "none", border: "none", cursor: "pointer",
                        color: p.featured ? "#fbbf24" : "var(--color-text-muted)",
                        display: "flex", alignItems: "center",
                        transition: "color 0.2s ease",
                      }}
                    >
                      <Star size={16} fill={p.featured ? "#fbbf24" : "none"} />
                    </button>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Link
                        href={`/admin/projects/${p.id}`}
                        style={{ display: "flex", alignItems: "center", padding: "0.375rem", borderRadius: "8px", color: "var(--color-text-muted)", transition: "color 0.2s ease, background 0.2s ease" }}
                        aria-label="Edit project"
                      >
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id, p.title)}
                        disabled={deletingId === p.id}
                        style={{ display: "flex", alignItems: "center", padding: "0.375rem", borderRadius: "8px", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", transition: "color 0.2s ease" }}
                        aria-label="Delete project"
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f87171"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)"; }}
                      >
                        {deletingId === p.id ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Trash2 size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {projects.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>
              No projects yet. <Link href="/admin/projects/new" style={{ color: "var(--color-accent-hover)" }}>Create your first project</Link>
            </div>
          )}
        </div>
      )}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
