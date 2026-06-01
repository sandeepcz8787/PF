"use client";

import { useState } from "react";
import { useHero, useUpdateHero } from "@/hooks/useHero";
import { useSiteConfig, useUpdateSiteConfig } from "@/hooks/useSiteConfig";
import { Save, Loader2, Zap, User, Star, Briefcase, BookOpen, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";
 
interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  multiline?: boolean;
  placeholder?: string;
}
 
const Field = ({
  label,
  id,
  value,
  onChange,
  multiline = false,
  placeholder = "",
}: FieldProps) => (
  <div>
    <label
      htmlFor={id}
      style={{
        display: "block",
        fontSize: "0.8125rem",
        fontWeight: 600,
        color: "var(--color-text-secondary)",
        marginBottom: "0.5rem",
      }}
    >
      {label}
    </label>
    {multiline ? (
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--color-border)",
          borderRadius: "10px",
          color: "var(--color-text-primary)",
          fontSize: "0.9375rem",
          outline: "none",
          fontFamily: "inherit",
          resize: "vertical",
          transition: "border-color 0.2s ease",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--color-accent)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--color-border)";
        }}
      />
    ) : (
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid var(--color-border)",
          borderRadius: "10px",
          color: "var(--color-text-primary)",
          fontSize: "0.9375rem",
          outline: "none",
          transition: "border-color 0.2s ease",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "var(--color-accent)";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "var(--color-border)";
        }}
      />
    )}
  </div>
);
 
export default function AdminHeroPage() {
  const { data: hero, isLoading } = useHero();
  const { mutateAsync: updateHero, isPending } = useUpdateHero();
  const { data: config } = useSiteConfig();
  const { mutateAsync: updateConfig } = useUpdateSiteConfig();
  
  const [activeTab, setActiveTab] = useState<"hero" | "about" | "superpowers" | "experience" | "education">("hero");

  const [form, setForm] = useState({
    name: "", title: "", tagline: "", description: "",
    avatarUrl: "",
    portraitUrl: "",
    githubUrl: "", linkedinUrl: "", twitterUrl: "", resumeUrl: "",
    aboutTitle: "", aboutBio: "",
    aboutDayJob: "", aboutOutOfOffice: "",
    superpower1Title: "", superpower1Desc: "",
    superpower2Title: "", superpower2Desc: "",
    superpower3Title: "", superpower3Desc: "",
    superpower4Title: "", superpower4Desc: "",
    exp1Years: "", exp1Company: "", exp1Role: "", exp1Desc: "",
    exp2Years: "", exp2Company: "", exp2Role: "", exp2Desc: "",
    exp3Years: "", exp3Company: "", exp3Role: "", exp3Desc: "",
    exp4Years: "", exp4Company: "", exp4Role: "", exp4Desc: "",
    edu1Years: "", edu1School: "", edu1Degree: "", edu1Desc: "",
    edu2Years: "", edu2School: "", edu2Degree: "", edu2Desc: "",
    edu3Years: "", edu3School: "", edu3Degree: "", edu3Desc: "",
    edu4Years: "", edu4School: "", edu4Degree: "", edu4Desc: "",
  });
  
  const [initialized, setInitialized] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (hero && !initialized) {
    setForm({
      name: hero.name ?? "",
      title: hero.title ?? "",
      tagline: hero.tagline ?? "",
      description: hero.description ?? "",
      avatarUrl: hero.avatarUrl ?? "",
      portraitUrl: hero.portraitUrl ?? "",
      githubUrl: hero.githubUrl ?? "",
      linkedinUrl: hero.linkedinUrl ?? "",
      twitterUrl: hero.twitterUrl ?? "",
      resumeUrl: hero.resumeUrl ?? "",
      aboutTitle: hero.aboutTitle ?? "",
      aboutBio: hero.aboutBio ?? "",
      aboutDayJob: hero.aboutDayJob ?? "",
      aboutOutOfOffice: hero.aboutOutOfOffice ?? "",
      superpower1Title: hero.superpower1Title ?? "",
      superpower1Desc: hero.superpower1Desc ?? "",
      superpower2Title: hero.superpower2Title ?? "",
      superpower2Desc: hero.superpower2Desc ?? "",
      superpower3Title: hero.superpower3Title ?? "",
      superpower3Desc: hero.superpower3Desc ?? "",
      superpower4Title: hero.superpower4Title ?? "",
      superpower4Desc: hero.superpower4Desc ?? "",
      exp1Years: hero.exp1Years ?? "",
      exp1Company: hero.exp1Company ?? "",
      exp1Role: hero.exp1Role ?? "",
      exp1Desc: hero.exp1Desc ?? "",
      exp2Years: hero.exp2Years ?? "",
      exp2Company: hero.exp2Company ?? "",
      exp2Role: hero.exp2Role ?? "",
      exp2Desc: hero.exp2Desc ?? "",
      exp3Years: hero.exp3Years ?? "",
      exp3Company: hero.exp3Company ?? "",
      exp3Role: hero.exp3Role ?? "",
      exp3Desc: hero.exp3Desc ?? "",
      exp4Years: hero.exp4Years ?? "",
      exp4Company: hero.exp4Company ?? "",
      exp4Role: hero.exp4Role ?? "",
      exp4Desc: hero.exp4Desc ?? "",
      edu1Years: hero.edu1Years ?? "",
      edu1School: hero.edu1School ?? "",
      edu1Degree: hero.edu1Degree ?? "",
      edu1Desc: hero.edu1Desc ?? "",
      edu2Years: hero.edu2Years ?? "",
      edu2School: hero.edu2School ?? "",
      edu2Degree: hero.edu2Degree ?? "",
      edu2Desc: hero.edu2Desc ?? "",
      edu3Years: hero.edu3Years ?? "",
      edu3School: hero.edu3School ?? "",
      edu3Degree: hero.edu3Degree ?? "",
      edu3Desc: hero.edu3Desc ?? "",
      edu4Years: hero.edu4Years ?? "",
      edu4School: hero.edu4School ?? "",
      edu4Degree: hero.edu4Degree ?? "",
      edu4Desc: hero.edu4Desc ?? "",
    });
    setInitialized(true);
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetField: "avatarUrl" | "portraitUrl" | "resumeUrl") => {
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
      setForm(prev => ({ ...prev, [targetField]: data.url }));
      
      let label = "Profile image";
      if (targetField === "portraitUrl") label = "Portrait image";
      if (targetField === "resumeUrl") label = "Resume PDF";
      
      toast.success(`${label} uploaded successfully!`);
    } catch {
      toast.error("Failed to upload file.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    try {
      await updateHero(form);
      toast.success("Hero, About, Superpowers & Education updated successfully!");
    } catch {
      toast.error("Failed to save changes.");
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
        <Loader2 size={24} style={{ color: "var(--color-accent)", animation: "spin 1s linear infinite" }} />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "840px", paddingBottom: "3rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
            Profile & Section Editor
          </h1>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
            Dynamically update your Hero, About me sub-sections, superpowers, experience logs and education history.
          </p>
        </div>
        <button
          id="hero-save-btn"
          onClick={handleSave}
          disabled={isPending}
          className="btn-primary"
          style={{ opacity: isPending ? 0.7 : 1 }}
        >
          {isPending ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Save size={15} />}
          {isPending ? "Saving..." : "Save changes"}
        </button>
      </div>

      {/* Hero section visibility toggle */}
      {config && (
        <div className="card" style={{ padding: "1rem 1.5rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-primary)" }}>
              Show Hero Section on Homepage
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>
              Toggle visibility of the wavy text title banner and splash bio on the landing page.
            </div>
          </div>
          <input
            type="checkbox"
            checked={config.heroEnabled}
            onChange={async (e) => {
              try {
                await updateConfig({ heroEnabled: e.target.checked });
                toast.success(e.target.checked ? "Hero section enabled on homepage!" : "Hero section hidden from homepage!");
              } catch {
                toast.error("Failed to toggle Hero section visibility.");
              }
            }}
            style={{ width: "18px", height: "18px", accentColor: "var(--color-accent)", cursor: "pointer" }}
          />
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--color-border)", paddingBottom: "0.5rem" }}>
        {[
          { id: "hero", label: "Hero Details", icon: User },
          { id: "about", label: "About Bio & Work", icon: Star },
          { id: "superpowers", label: "My Superpowers", icon: Zap },
          { id: "experience", label: "Professional Experience", icon: Briefcase },
          { id: "education", label: "Education History", icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                borderRadius: "8px",
                border: "none",
                background: active ? "var(--color-accent)" : "transparent",
                color: active ? "var(--color-bg)" : "var(--color-text-secondary)",
                fontSize: "0.875rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "hero" && (
        <div className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Profile Picture Upload row */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", borderBottom: "1px solid var(--color-border)", paddingBottom: "1.5rem" }}>
            <div style={{ position: "relative", width: "72px", height: "72px", borderRadius: "50%", overflow: "hidden", border: "2px solid var(--color-border)", flexShrink: 0 }}>
              <img 
                src={form.avatarUrl || "/sandeep_avatar.png"} 
                alt="Avatar Preview" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
              />
            </div>
            <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label htmlFor="hero-avatar" style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>
                Profile Picture / Avatar
              </label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input 
                  id="hero-avatar" 
                  type="text" 
                  value={form.avatarUrl} 
                  onChange={(e) => setForm((p) => ({ ...p, avatarUrl: e.target.value }))} 
                  placeholder="https://... or /uploads/..." 
                  style={{
                    flexGrow: 1, padding: "0.5rem 0.75rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--color-border)", borderRadius: "8px",
                    color: "var(--color-text-primary)", fontSize: "0.875rem", outline: "none"
                  }}
                />
                <label style={{ 
                  display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", 
                  background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "8px", 
                  cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                  color: "var(--color-text-primary)", transition: "all 0.2s ease"
                }} className="btn-ghost">
                  {uploading ? "..." : "Upload image"}
                  <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "avatarUrl")} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
            <Field label="Name" id="hero-name" value={form.name} onChange={(v) => setForm((p) => ({ ...p, name: v }))} placeholder="Taamannae" />
            <Field label="Title / Role" id="hero-title" value={form.title} onChange={(v) => setForm((p) => ({ ...p, title: v }))} placeholder="Gen AI @ Figma" />
          </div>
          <Field label="Tagline" id="hero-tagline" value={form.tagline} onChange={(v) => setForm((p) => ({ ...p, tagline: v }))} placeholder="I could eat my weight in Korean short ribs" />
          <Field label="Hero Bio Description" id="hero-description" value={form.description} onChange={(v) => setForm((p) => ({ ...p, description: v }))} multiline placeholder="I'm a product designer who thrives on..." />

          <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1.5rem" }}>
            <div style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Social Links
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              <Field label="GitHub URL" id="hero-github" value={form.githubUrl} onChange={(v) => setForm((p) => ({ ...p, githubUrl: v }))} placeholder="https://github.com/..." />
              <Field label="LinkedIn URL" id="hero-linkedin" value={form.linkedinUrl} onChange={(v) => setForm((p) => ({ ...p, linkedinUrl: v }))} placeholder="https://linkedin.com/in/..." />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginTop: "1rem" }}>
              <Field label="Twitter URL" id="hero-twitter" value={form.twitterUrl} onChange={(v) => setForm((p) => ({ ...p, twitterUrl: v }))} placeholder="https://twitter.com/..." />
              
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <label htmlFor="hero-resume" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "0.15rem" }}>
                  Resume URL / PDF
                </label>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <input 
                    id="hero-resume" 
                    type="text" 
                    value={form.resumeUrl} 
                    onChange={(e) => setForm((p) => ({ ...p, resumeUrl: e.target.value }))} 
                    placeholder="https://... or /uploads/..." 
                    style={{
                      flexGrow: 1, padding: "0.75rem 1rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--color-border)", borderRadius: "10px",
                      color: "var(--color-text-primary)", fontSize: "0.9375rem", outline: "none",
                      transition: "border-color 0.2s ease",
                    }}
                    onFocus={(e) => { e.target.style.borderColor = "var(--color-accent)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "var(--color-border)"; }}
                  />
                  <label style={{ 
                    display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1.25rem", 
                    background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "10px", 
                    cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                    color: "var(--color-text-primary)", transition: "all 0.2s ease"
                  }} className="btn-ghost">
                    {uploading ? "..." : "Upload PDF"}
                    <input type="file" accept=".pdf" onChange={(e) => handleFileUpload(e, "resumeUrl")} style={{ display: "none" }} />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "about" && (
        <div className="card" style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Portrait Image Upload row */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", borderBottom: "1px solid var(--color-border)", paddingBottom: "1.5rem" }}>
            <div style={{ position: "relative", width: "90px", height: "120px", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--color-border)", flexShrink: 0, boxShadow: "var(--shadow-sm)" }}>
              <img 
                src={form.portraitUrl || "/sandeep_avatar.png"} 
                alt="Portrait Preview" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }} 
              />
            </div>
            <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label htmlFor="about-avatar" style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-text-secondary)" }}>
                Portrait Image
              </label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input 
                  id="about-avatar" 
                  type="text" 
                  value={form.portraitUrl} 
                  onChange={(e) => setForm((p) => ({ ...p, portraitUrl: e.target.value }))} 
                  placeholder="https://... or /uploads/..." 
                  style={{
                    flexGrow: 1, padding: "0.5rem 0.75rem",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--color-border)", borderRadius: "8px",
                    color: "var(--color-text-primary)", fontSize: "0.875rem", outline: "none"
                  }}
                />
                <label style={{ 
                  display: "flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", 
                  background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "8px", 
                  cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                  color: "var(--color-text-primary)", transition: "all 0.2s ease"
                }} className="btn-ghost">
                  {uploading ? "..." : "Upload image"}
                  <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, "portraitUrl")} style={{ display: "none" }} />
                </label>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.25rem", borderBottom: "1px solid var(--color-border)", paddingBottom: "1.5rem", marginBottom: "0.5rem" }}>
            <Field
              label="About Page: Header Greeting / Title"
              id="about-title"
              value={form.aboutTitle}
              onChange={(v) => setForm((p) => ({ ...p, aboutTitle: v }))}
              placeholder="Hello,"
            />
            <Field
              label="About Page: Main Biography"
              id="about-bio"
              value={form.aboutBio}
              onChange={(v) => setForm((p) => ({ ...p, aboutBio: v }))}
              multiline
              placeholder="I'm a product designer who thrives on all things ambiguous and gnarly..."
            />
          </div>

          <Field
            label="About Page: Day Job Section Description"
            id="about-day-job"
            value={form.aboutDayJob}
            onChange={(v) => setForm((p) => ({ ...p, aboutDayJob: v }))}
            multiline
            placeholder="Currently, I am a Staff Product Designer at Figma..."
          />
          <Field
            label="About Page: Out of Office Section Description"
            id="about-out-of-office"
            value={form.aboutOutOfOffice}
            onChange={(v) => setForm((p) => ({ ...p, aboutOutOfOffice: v }))}
            multiline
            placeholder="When I'm not building things, I love traveling..."
          />
        </div>
      )}

      {activeTab === "superpowers" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Superpower #1</div>
            <Field label="Title" id="sp1-title" value={form.superpower1Title} onChange={(v) => setForm((p) => ({ ...p, superpower1Title: v }))} placeholder="Structure in ambiguity" />
            <Field label="Description" id="sp1-desc" value={form.superpower1Desc} onChange={(v) => setForm((p) => ({ ...p, superpower1Desc: v }))} multiline placeholder="I have a knack for adding clarity..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Superpower #2</div>
            <Field label="Title" id="sp2-title" value={form.superpower2Title} onChange={(v) => setForm((p) => ({ ...p, superpower2Title: v }))} placeholder="Storytelling" />
            <Field label="Description" id="sp2-desc" value={form.superpower2Desc} onChange={(v) => setForm((p) => ({ ...p, superpower2Desc: v }))} multiline placeholder="I love taking complicated concepts..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Superpower #3</div>
            <Field label="Title" id="sp3-title" value={form.superpower3Title} onChange={(v) => setForm((p) => ({ ...p, superpower3Title: v }))} placeholder="Design speed" />
            <Field label="Description" id="sp3-desc" value={form.superpower3Desc} onChange={(v) => setForm((p) => ({ ...p, superpower3Desc: v }))} multiline placeholder="I have optimized my workflows..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Superpower #4</div>
            <Field label="Title" id="sp4-title" value={form.superpower4Title} onChange={(v) => setForm((p) => ({ ...p, superpower4Title: v }))} placeholder="Design 🤝 development" />
            <Field label="Description" id="sp4-desc" value={form.superpower4Desc} onChange={(v) => setForm((p) => ({ ...p, superpower4Desc: v }))} multiline placeholder="As a trained engineer, I understand..." />
          </div>
        </div>
      )}

      {activeTab === "experience" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Experience Entry #1</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="exp1-years" value={form.exp1Years} onChange={(v) => setForm((p) => ({ ...p, exp1Years: v }))} placeholder="2023–Now" />
              <Field label="Company / Entity" id="exp1-company" value={form.exp1Company} onChange={(v) => setForm((p) => ({ ...p, exp1Company: v }))} placeholder="Figma" />
              <Field label="Role / Title" id="exp1-role" value={form.exp1Role} onChange={(v) => setForm((p) => ({ ...p, exp1Role: v }))} placeholder="Product designer" />
            </div>
            <Field label="Role Description" id="exp1-desc" value={form.exp1Desc} onChange={(v) => setForm((p) => ({ ...p, exp1Desc: v }))} multiline placeholder="Product designer on AI." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Experience Entry #2</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="exp2-years" value={form.exp2Years} onChange={(v) => setForm((p) => ({ ...p, exp2Years: v }))} placeholder="2016–2023" />
              <Field label="Company / Entity" id="exp2-company" value={form.exp2Company} onChange={(v) => setForm((p) => ({ ...p, exp2Company: v }))} placeholder="Freelance" />
              <Field label="Role / Title" id="exp2-role" value={form.exp2Role} onChange={(v) => setForm((p) => ({ ...p, exp2Role: v }))} placeholder="Product designer" />
            </div>
            <Field label="Role Description" id="exp2-desc" value={form.exp2Desc} onChange={(v) => setForm((p) => ({ ...p, exp2Desc: v }))} multiline placeholder="Led the design and implementation..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Experience Entry #3</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="exp3-years" value={form.exp3Years} onChange={(v) => setForm((p) => ({ ...p, exp3Years: v }))} placeholder="2020–2021" />
              <Field label="Company / Entity" id="exp3-company" value={form.exp3Company} onChange={(v) => setForm((p) => ({ ...p, exp3Company: v }))} placeholder="Instok" />
              <Field label="Role / Title" id="exp3-role" value={form.exp3Role} onChange={(v) => setForm((p) => ({ ...p, exp3Role: v }))} placeholder="Co-founder & Head of design" />
            </div>
            <Field label="Role Description" id="exp3-desc" value={form.exp3Desc} onChange={(v) => setForm((p) => ({ ...p, exp3Desc: v }))} multiline placeholder="Designed full branding..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Experience Entry #4</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="exp4-years" value={form.exp4Years} onChange={(v) => setForm((p) => ({ ...p, exp4Years: v }))} placeholder="2020–2021" />
              <Field label="Company / Entity" id="exp4-company" value={form.exp4Company} onChange={(v) => setForm((p) => ({ ...p, exp4Company: v }))} placeholder="Not Dev" />
              <Field label="Role / Title" id="exp4-role" value={form.exp4Role} onChange={(v) => setForm((p) => ({ ...p, exp4Role: v }))} placeholder="Product designer" />
            </div>
            <Field label="Role Description" id="exp4-desc" value={form.exp4Desc} onChange={(v) => setForm((p) => ({ ...p, exp4Desc: v }))} multiline placeholder="Designed and built custom..." />
          </div>
        </div>
      )}

      {activeTab === "education" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Education Slot #1</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="edu1-years" value={form.edu1Years} onChange={(v) => setForm((p) => ({ ...p, edu1Years: v }))} placeholder="2018–2020" />
              <Field label="School / Institution" id="edu1-school" value={form.edu1School} onChange={(v) => setForm((p) => ({ ...p, edu1School: v }))} placeholder="University of Toronto" />
              <Field label="Degree / Major" id="edu1-degree" value={form.edu1Degree} onChange={(v) => setForm((p) => ({ ...p, edu1Degree: v }))} placeholder="Master of Information (MI) in User Experience Design" />
            </div>
            <Field label="Course Description" id="edu1-desc" value={form.edu1Desc} onChange={(v) => setForm((p) => ({ ...p, edu1Desc: v }))} multiline placeholder="Specialized in Human-Computer Interaction..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Education Slot #2</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="edu2-years" value={form.edu2Years} onChange={(v) => setForm((p) => ({ ...p, edu2Years: v }))} placeholder="2014–2018" />
              <Field label="School / Institution" id="edu2-school" value={form.edu2School} onChange={(v) => setForm((p) => ({ ...p, edu2School: v }))} placeholder="University of Toronto" />
              <Field label="Degree / Major" id="edu2-degree" value={form.edu2Degree} onChange={(v) => setForm((p) => ({ ...p, edu2Degree: v }))} placeholder="Honours Bachelor of Science (HBSc)..." />
            </div>
            <Field label="Course Description" id="edu2-desc" value={form.edu2Desc} onChange={(v) => setForm((p) => ({ ...p, edu2Desc: v }))} multiline placeholder="Conducted cognitive research at the intersection..." />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Education Slot #3</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="edu3-years" value={form.edu3Years} onChange={(v) => setForm((p) => ({ ...p, edu3Years: v }))} placeholder="" />
              <Field label="School / Institution" id="edu3-school" value={form.edu3School} onChange={(v) => setForm((p) => ({ ...p, edu3School: v }))} placeholder="" />
              <Field label="Degree / Major" id="edu3-degree" value={form.edu3Degree} onChange={(v) => setForm((p) => ({ ...p, edu3Degree: v }))} placeholder="" />
            </div>
            <Field label="Course Description" id="edu3-desc" value={form.edu3Desc} onChange={(v) => setForm((p) => ({ ...p, edu3Desc: v }))} multiline placeholder="" />
          </div>

          <div className="card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ fontWeight: 700, fontSize: "0.9375rem" }}>Education Slot #4</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
              <Field label="Dates / Years" id="edu4-years" value={form.edu4Years} onChange={(v) => setForm((p) => ({ ...p, edu4Years: v }))} placeholder="" />
              <Field label="School / Institution" id="edu4-school" value={form.edu4School} onChange={(v) => setForm((p) => ({ ...p, edu4School: v }))} placeholder="" />
              <Field label="Degree / Major" id="edu4-degree" value={form.edu4Degree} onChange={(v) => setForm((p) => ({ ...p, edu4Degree: v }))} placeholder="" />
            </div>
            <Field label="Course Description" id="edu4-desc" value={form.edu4Desc} onChange={(v) => setForm((p) => ({ ...p, edu4Desc: v }))} multiline placeholder="" />
          </div>
        </div>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
