"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { useCreateBlogPost, useUpdateBlogPost } from "@/hooks/useBlog";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import slugify from "slugify";

interface Props { params: Promise<{ id: string }> }

export default function BlogFormPage({ params }: Props) {
  const resolvedParams = use(params);
  const isNew = resolvedParams.id === "new";
  const router = useRouter();
  const { mutateAsync: createPost, isPending: creating } = useCreateBlogPost();
  const { mutateAsync: updatePost, isPending: updating } = useUpdateBlogPost();
  const isPending = creating || updating;

  const { data: existing } = useQuery({
    queryKey: ["blog-post", resolvedParams.id],
    queryFn: async () => {
      if (isNew) return null;
      const res = await fetch(`/api/blog/${resolvedParams.id}`);
      if (!res.ok) return null;
      return res.json();
    },
    enabled: !isNew,
  });

  const [form, setForm] = useState({ title: "", slug: "", excerpt: "", content: "", coverImage: "", tags: "", published: false });
  const [initialized, setInitialized] = useState(false);

  if (existing && !initialized) {
    setForm({
      title: existing.title ?? "", slug: existing.slug ?? "",
      excerpt: existing.excerpt ?? "", content: existing.content ?? "",
      coverImage: existing.coverImage ?? "",
      tags: (existing.tags ?? []).join(", "),
      published: existing.published ?? false,
    });
    setInitialized(true);
  }

  const inputStyle = {
    width: "100%", padding: "0.75rem 1rem",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--color-border)", borderRadius: "10px",
    color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
    fontFamily: "inherit", transition: "border-color 0.2s ease",
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) };
    try {
      if (isNew) { await createPost(data); toast.success("Post created!"); }
      else { await updatePost({ id: resolvedParams.id, data }); toast.success("Post updated!"); }
      router.push("/admin/blog");
    } catch {
      toast.error("Failed to save post.");
    }
  };

  return (
    <div style={{ maxWidth: "860px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
        <Link href="/admin/blog" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "var(--color-text-muted)", textDecoration: "none" }}>
          <ArrowLeft size={16} /> Back
        </Link>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
          {isNew ? "New Blog Post" : "Edit Post"}
        </h1>
      </div>

      <form id="blog-form" onSubmit={handleSubmit}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1.5rem" }} className="blog-form-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                { label: "Title", id: "blog-title", value: form.title, onChange: (v: string) => setForm((p) => ({ ...p, title: v, slug: isNew ? slugify(v, { lower: true, strict: true }) : p.slug })), placeholder: "Post title" },
                { label: "Slug", id: "blog-slug", value: form.slug, onChange: (v: string) => setForm((p) => ({ ...p, slug: v })), placeholder: "post-slug" },
              ].map(({ label, id, value, onChange, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>{label} *</label>
                  <input id={id} required value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
                </div>
              ))}
              <div>
                <label htmlFor="blog-excerpt" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Excerpt *</label>
                <textarea id="blog-excerpt" required rows={2} value={form.excerpt} onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))} placeholder="Brief summary..." style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="blog-content" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Content (HTML)</label>
                <textarea id="blog-content" rows={14} value={form.content} onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
                  placeholder="<h2>Introduction</h2><p>Write your post here...</p>"
                  style={{ ...inputStyle, resize: "vertical", fontFamily: "monospace", fontSize: "0.8125rem" }}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <button id="blog-submit-btn" type="submit" disabled={isPending} className="btn-primary" style={{ justifyContent: "center" }}>
                {isPending ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Save size={15} />}
                {isPending ? "Saving..." : "Save post"}
              </button>
              <label style={{ display: "flex", alignItems: "center", gap: "0.75rem", cursor: "pointer" }}>
                <input type="checkbox" checked={form.published} onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))} style={{ width: "16px", height: "16px", accentColor: "var(--color-accent)" }} />
                <div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-text-primary)" }}>Published</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>Visible on blog</div>
                </div>
              </label>
            </div>
            <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label htmlFor="blog-tags" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Tags (comma separated)</label>
                <input id="blog-tags" value={form.tags} onChange={(e) => setForm((p) => ({ ...p, tags: e.target.value }))} placeholder="Design, UX, React" style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
              <div>
                <label htmlFor="blog-cover" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Cover Image URL</label>
                <input id="blog-cover" value={form.coverImage} onChange={(e) => setForm((p) => ({ ...p, coverImage: e.target.value }))} placeholder="https://..." style={inputStyle}
                  onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }} />
              </div>
            </div>
          </div>
        </div>
      </form>
      <style>{`@media (max-width: 768px) { .blog-form-grid { grid-template-columns: 1fr !important; } } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
