"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, ExternalLink, Image as ImageIcon } from "lucide-react";
import { useCreateProject, useUpdateProject } from "@/hooks/useProjects";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import slugify from "slugify";

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProjectFormPage({ params }: Props) {
  const resolvedParams = use(params);
  const isNew = resolvedParams.id === "new";
  const router = useRouter();
  const { mutateAsync: createProject, isPending: creating } = useCreateProject();
  const { mutateAsync: updateProject, isPending: updating } = useUpdateProject();
  const isPending = creating || updating;

  const { data: existing } = useQuery({
    queryKey: ["project", resolvedParams.id],
    queryFn: async () => {
      if (isNew) return null;
      const res = await fetch(`/api/projects/${resolvedParams.id}`);
      if (!res.ok) return null;
      return res.json();
    },
    enabled: !isNew,
  });

  const [form, setForm] = useState({
    title: "", slug: "", description: "", content: "",
    coverImage: "", gifUrl: "", tags: "", liveUrl: "", githubUrl: "",
    featured: false, published: true, order: 0,
  });
  const [initialized, setInitialized] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGif, setUploadingGif] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: "coverImage" | "gifUrl") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === "coverImage") setUploadingCover(true);
    else setUploadingGif(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setForm(prev => ({ ...prev, [field]: data.url }));
      toast.success("File uploaded successfully!");
    } catch {
      toast.error("Failed to upload image.");
    } finally {
      if (field === "coverImage") setUploadingCover(false);
      else setUploadingGif(false);
    }
  };

  if (existing && !initialized) {
    setForm({
      title: existing.title ?? "",
      slug: existing.slug ?? "",
      description: existing.description ?? "",
      content: existing.content ?? "",
      coverImage: existing.coverImage ?? "",
      gifUrl: existing.gifUrl ?? "",
      tags: (existing.tags ?? []).join(", "),
      liveUrl: existing.liveUrl ?? "",
      githubUrl: existing.githubUrl ?? "",
      featured: existing.featured ?? false,
      published: existing.published ?? true,
      order: existing.order ?? 0,
    });
    setInitialized(true);
  }

  const handleTitleChange = (v: string) => {
    setForm((p) => ({
      ...p,
      title: v,
      slug: isNew ? slugify(v, { lower: true, strict: true }) : p.slug,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (isNew) {
        await createProject(data);
        toast.success("Project created!");
      } else {
        await updateProject({ id: resolvedParams.id, data });
        toast.success("Project updated! Live site refreshes instantly.");
      }
      router.push("/admin/projects");
    } catch {
      toast.error("Failed to save project.");
    }
  };

  const inputStyle = {
    width: "100%", padding: "0.75rem 1rem",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--color-border)", borderRadius: "10px",
    color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
    transition: "border-color 0.2s ease",
    fontFamily: "inherit",
  };

  return (
    <div style={{ maxWidth: "820px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <Link href="/admin/projects" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--color-text-muted)", textDecoration: "none" }}>
          <ArrowLeft size={16} /> Back
        </Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
          {isNew ? "New Project" : "Edit Project"}
        </h1>
      </div>

      <form id="project-form" onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem", alignItems: "start" }} className="proj-form-grid">
          {/* Main */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <label htmlFor="proj-title" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Title *</label>
                <input id="proj-title" required value={form.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Project title" style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="proj-slug" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Slug *</label>
                <input id="proj-slug" required value={form.slug} onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))} placeholder="my-project-slug" style={{ ...inputStyle, fontFamily: "monospace", fontSize: "0.875rem" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="proj-desc" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Short Description *</label>
                <textarea id="proj-desc" required value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} rows={2} placeholder="Brief project description" style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="proj-content" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Case Study Content (HTML)</label>
                <textarea id="proj-content" value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))} rows={10}
                  placeholder="<h2>Overview</h2><p>Write your case study here...</p>"
                  style={{ ...inputStyle, resize: "vertical", fontFamily: "monospace", fontSize: "0.8125rem" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
            </div>
          </div>

          {/* Sidebar settings */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <button id="proj-submit-btn" type="submit" disabled={isPending} className="btn-primary" style={{ justifyContent: "center", opacity: isPending ? 0.7 : 1 }}>
                {isPending ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Save size={15} />}
                {isPending ? "Saving..." : "Save project"}
              </button>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", paddingTop: "0.75rem", borderTop: "1px solid var(--color-border)" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={form.published} onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
                    style={{ width: "16px", height: "16px", accentColor: "var(--color-accent)" }} />
                  <div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-text-primary)" }}>Published</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Visible on public site</div>
                  </div>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
                  <input type="checkbox" checked={form.featured} onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                    style={{ width: "16px", height: "16px", accentColor: "var(--color-accent)" }} />
                  <div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-text-primary)" }}>Featured</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Shown on homepage</div>
                  </div>
                </label>
              </div>
            </div>

            <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.07em" }}>Details</div>
              <div>
                <label htmlFor="proj-tags" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Tags (comma separated)</label>
                <input id="proj-tags" value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} placeholder="UI/UX, React, Next.js" style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="proj-cover" style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  <ImageIcon size={13} /> Cover Image URL
                </label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <input id="proj-cover" value={form.coverImage} onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))} placeholder="https://..." style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
                  <label style={{ 
                    display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", 
                    background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "10px", 
                    cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                    color: "var(--color-text-primary)"
                  }}>
                    {uploadingCover ? "..." : "Upload"}
                    <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "coverImage")} style={{ display: "none" }} />
                  </label>
                </div>
              </div>
              <div>
                <label htmlFor="proj-gif" style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  <ImageIcon size={13} /> GIF / Preview URL
                </label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <input id="proj-gif" value={form.gifUrl} onChange={(e) => setForm((p) => ({ ...p, gifUrl: e.target.value }))} placeholder="https://... or /uploads/..." style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
                  <label style={{ 
                    display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", 
                    background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "10px", 
                    cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                    color: "var(--color-text-primary)"
                  }}>
                    {uploadingGif ? "..." : "Upload"}
                    <input type="file" accept="image/gif,image/*" onChange={(e) => handleFileUpload(e, "gifUrl")} style={{ display: "none" }} />
                  </label>
                </div>
              </div>
              <div>
                <label htmlFor="proj-live" style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  <ExternalLink size={13} /> Live URL
                </label>
                <input id="proj-live" value={form.liveUrl} onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))} placeholder="https://..." style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="proj-github" style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> GitHub URL
                </label>
                <input id="proj-github" value={form.githubUrl} onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))} placeholder="https://github.com/..." style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
            </div>
          </div>
        </div>
      </form>

      <style>{`
        @media (max-width: 768px) { .proj-form-grid { grid-template-columns: 1fr !important; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
