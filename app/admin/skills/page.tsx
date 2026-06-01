"use client";

import { useState } from "react";
import { useSkills, useAddSkill, useUpdateSkill, useDeleteSkill } from "@/hooks/useSkills";
import { Plus, Trash2, Edit2, Loader2, Save, X, ArrowUp, ArrowDown } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSkillsPage() {
  const { data: skills, isLoading } = useSkills();
  const addSkillMutation = useAddSkill();
  const updateSkillMutation = useUpdateSkill();
  const deleteSkillMutation = useDeleteSkill();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  
  // Form State
  const [form, setForm] = useState({
    name: "",
    category: "Development",
    icon: "",
    order: 0,
  });

  const categories = ["Design", "Development", "Strategy"];

  const resetForm = () => {
    setForm({
      name: "",
      category: "Development",
      icon: "",
      order: skills ? skills.length + 1 : 0,
    });
    setEditingId(null);
  };

  const handleEdit = (skill: any) => {
    setEditingId(skill.id);
    setForm({
      name: skill.name,
      category: skill.category,
      icon: skill.icon ?? "",
      order: skill.order,
    });
  };

  const handleIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      setForm(prev => ({ ...prev, icon: data.url }));
      toast.success("Skill logo uploaded successfully!");
    } catch {
      toast.error("Failed to upload skill logo.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Skill name is required!");
      return;
    }

    try {
      // Under the hood, keep level set to 100
      const payload = {
        ...form,
        level: 100,
      };

      if (editingId) {
        await updateSkillMutation.mutateAsync({
          id: editingId,
          ...payload,
        });
        toast.success("Skill updated successfully!");
      } else {
        await addSkillMutation.mutateAsync(payload);
        toast.success("Skill added successfully!");
      }
      resetForm();
    } catch {
      toast.error("Failed to save skill.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill log?")) return;
    try {
      await deleteSkillMutation.mutateAsync(id);
      toast.success("Skill deleted successfully!");
    } catch {
      toast.error("Failed to delete skill.");
    }
  };

  const adjustOrder = async (skill: any, direction: "up" | "down") => {
    if (!skills) return;
    const newOrder = direction === "up" ? skill.order - 1 : skill.order + 1;
    try {
      await updateSkillMutation.mutateAsync({
        ...skill,
        order: Math.max(0, newOrder),
      });
    } catch {
      toast.error("Failed to reorder skill.");
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
        <Loader2 size={24} style={{ color: "var(--color-accent)", animation: "spin 1s linear infinite" }} />
      </div>
    );
  }

  // Group skills by category
  const skillsByCategory = categories.reduce((acc, cat) => {
    acc[cat] = (skills ?? []).filter((s) => s.category === cat).sort((a, b) => a.order - b.order);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div style={{ maxWidth: "1000px", paddingBottom: "3rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
          Skills Inventory
        </h1>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
          Add, organize, and tweak your professional capabilities dynamically.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.9fr", gap: "2.5rem" }} className="skills-grid-admin">
        {/* Left Column: Form Card */}
        <div>
          <div className="card" style={{ padding: "1.75rem", position: "sticky", top: "100px" }}>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--color-text-primary)", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              {editingId ? "Edit Skill details" : "Add New Skill Log"}
            </h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  Skill Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Next.js, Figma, User Research"
                  style={{
                    width: "100%", padding: "0.75rem 1rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--color-border)", borderRadius: "10px",
                    color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                  style={{
                    width: "100%", padding: "0.75rem 1rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--color-border)", borderRadius: "10px",
                    color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
                  }}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} style={{ background: "var(--color-bg-secondary)", color: "var(--color-text-primary)" }}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", border: "1px solid var(--color-border)", borderRadius: "10px", padding: "0.75rem", background: "rgba(255,255,255,0.01)" }}>
                  <div style={{ width: "80px", height: "80px", borderRadius: "8px", border: "1px solid var(--color-border)", background: "rgba(0,0,0,0.05)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                    {form.icon ? (
                      <img src={form.icon} alt="Skill Icon Preview" style={{ width: "100%", height: "100%", objectFit: "contain", padding: "6px" }} />
                    ) : (
                      <span style={{ fontSize: "0.7rem", color: "var(--color-text-muted)" }}>80x80px</span>
                    )}
                  </div>
                  <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    <label style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>
                      Logo Icon (80px Preview)
                    </label>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <input
                        type="text"
                        value={form.icon}
                        onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                        placeholder="/uploads/logo.png"
                        style={{
                          flexGrow: 1, padding: "0.4rem 0.6rem",
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid var(--color-border)", borderRadius: "6px",
                          color: "var(--color-text-primary)", fontSize: "0.8125rem", outline: "none",
                        }}
                      />
                      <label style={{
                        display: "flex", alignItems: "center", justifyContent: "center", padding: "0 0.75rem",
                        background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "6px",
                        cursor: "pointer", fontSize: "0.75rem", fontWeight: 600, whiteSpace: "nowrap",
                        color: "var(--color-text-primary)", transition: "all 0.2s ease"
                      }} className="btn-ghost">
                        {uploading ? "..." : "Upload"}
                        <input type="file" accept="image/*" onChange={handleIconUpload} style={{ display: "none" }} />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                    Sorting Order
                  </label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm((p) => ({ ...p, order: parseInt(e.target.value) || 0 }))}
                    style={{
                      width: "100%", padding: "0.75rem 1rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--color-border)", borderRadius: "10px",
                      color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button
                  type="submit"
                  className="btn-primary"
                  style={{ flexGrow: 1 }}
                >
                  <Save size={15} />
                  {editingId ? "Update Skill" : "Add Skill"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-ghost"
                    style={{ border: "1px solid var(--color-border)", paddingInline: "0.75rem" }}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Dynamic Lists grouped by Categories */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {categories.map((category) => {
            const list = skillsByCategory[category] ?? [];
            return (
              <div key={category} className="card" style={{ padding: "1.5rem" }}>
                <h3 style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.08em", borderBottom: "1px solid var(--color-border)", paddingBottom: "0.75rem", marginBottom: "1rem" }}>
                  {category} Logs ({list.length})
                </h3>

                {list.length === 0 ? (
                  <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", paddingBlock: "1rem" }}>No skills added in this category yet.</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {list.map((skill) => (
                      <div
                        key={skill.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1rem",
                          padding: "0.75rem 1rem",
                          borderRadius: "10px",
                          background: "rgba(255,255,255,0.02)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        {/* Logo Icon inside list */}
                        <div style={{ width: "48px", height: "48px", borderRadius: "8px", border: "1px solid var(--color-border)", background: "rgba(0,0,0,0.05)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: 0 }}>
                          {skill.icon ? (
                            <img src={skill.icon} alt={skill.name} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }} />
                          ) : (
                            <span style={{ fontSize: "0.6rem", color: "var(--color-text-muted)" }}>No Icon</span>
                          )}
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "0.15rem", flexGrow: 1 }}>
                          <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-text-primary)" }}>{skill.name}</span>
                          <span style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>order: {skill.order}</span>
                        </div>

                        {/* Reordering and Actions block */}
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <button
                            onClick={() => adjustOrder(skill, "up")}
                            style={{ background: "transparent", border: "none", color: "var(--color-text-muted)", cursor: "pointer", padding: "4px" }}
                            title="Move Up"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            onClick={() => adjustOrder(skill, "down")}
                            style={{ background: "transparent", border: "none", color: "var(--color-text-muted)", cursor: "pointer", padding: "4px" }}
                            title="Move Down"
                          >
                            <ArrowDown size={14} />
                          </button>
                          <button
                            onClick={() => handleEdit(skill)}
                            style={{ background: "transparent", border: "none", color: "var(--color-accent)", cursor: "pointer", padding: "4px", marginLeft: "4px" }}
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(skill.id)}
                            style={{ background: "transparent", border: "none", color: "#f87171", cursor: "pointer", padding: "4px" }}
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skills-grid-admin {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
