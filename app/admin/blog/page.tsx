"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import { useBlogPosts, useDeleteBlogPost, useUpdateBlogPost } from "@/hooks/useBlog";
import toast from "react-hot-toast";
import { formatDate } from "@/lib/utils";

export default function AdminBlogPage() {
  const { data: posts = [], isLoading } = useBlogPosts(false);
  const { mutateAsync: deletePost } = useDeleteBlogPost();
  const { mutateAsync: updatePost } = useUpdateBlogPost();
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;
    setDeletingId(id);
    try {
      await deletePost(id);
      toast.success("Post deleted.");
    } catch {
      toast.error("Failed to delete post.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>Blog Posts</h1>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>{posts.length} posts total</p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary" id="admin-new-post-btn">
          <Plus size={16} /> New Post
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
                {["Title", "Tags", "Date", "Status", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "0.875rem 1.25rem", textAlign: "left", fontSize: "0.75rem", fontWeight: 600, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} style={{ borderBottom: "1px solid var(--color-border)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                >
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ fontWeight: 500, color: "var(--color-text-primary)", fontSize: "0.9375rem" }}>{post.title}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>{post.excerpt.slice(0, 60)}...</div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                      {post.tags.slice(0, 2).map((t) => <span key={t} className="skill-pill" style={{ fontSize: "0.7rem" }}>{t}</span>)}
                    </div>
                  </td>
                  <td style={{ padding: "1rem 1.25rem", fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                    {formatDate(post.createdAt)}
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <button
                      onClick={() => updatePost({ id: post.id, data: { published: !post.published } }).then(() => toast.success("Updated!"))}
                      style={{
                        display: "flex", alignItems: "center", gap: "0.375rem",
                        padding: "0.3rem 0.75rem", borderRadius: "100px", border: "none", cursor: "pointer",
                        background: post.published ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)",
                        color: post.published ? "#34d399" : "var(--color-text-muted)",
                        fontSize: "0.8rem", fontWeight: 500,
                      }}
                    >
                      {post.published ? <Eye size={13} /> : <EyeOff size={13} />}
                      {post.published ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td style={{ padding: "1rem 1.25rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Link href={`/admin/blog/${post.id}`} style={{ display: "flex", padding: "0.375rem", borderRadius: "8px", color: "var(--color-text-muted)" }}>
                        <Pencil size={15} />
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id, post.title)}
                        disabled={deletingId === post.id}
                        style={{ display: "flex", padding: "0.375rem", borderRadius: "8px", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f87171"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)"; }}
                      >
                        {deletingId === post.id ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Trash2 size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && (
            <div style={{ textAlign: "center", padding: "3rem", color: "var(--color-text-muted)" }}>
              No posts yet. <Link href="/admin/blog/new" style={{ color: "var(--color-accent-hover)" }}>Write your first post</Link>
            </div>
          )}
        </div>
      )}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
