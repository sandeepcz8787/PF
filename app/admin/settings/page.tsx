"use client";

import { useState, useEffect } from "react";
import { useSiteConfig, useUpdateSiteConfig } from "@/hooks/useSiteConfig";
import { Save, Loader2, Upload, Clipboard, Trash2, Layout, Palette, ToggleLeft, Image as ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const { data: config, isLoading } = useSiteConfig();
  const { mutateAsync: updateConfig, isPending } = useUpdateSiteConfig();

  const [activeTab, setActiveTab] = useState<"design" | "media">("design");
  const [form, setForm] = useState({
    theme: "beige",
    accentColor: "#000000",
    fontSans: "Inter",
    fontDisplay: "Manrope",
    heroEnabled: true,
    projectsEnabled: true,
    aboutEnabled: true,
    skillsEnabled: true,
    contactEnabled: true,
    cardStyle: "borderless",
    animationSpeed: "medium",
    logoUrl: "",
  });
  const [initialized, setInitialized] = useState(false);

  // Media state
  const [mediaFiles, setMediaFiles] = useState<string[]>([]);
  const [loadingMedia, setLoadingMedia] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (config && !initialized) {
      setForm({
        theme: config.theme ?? "beige",
        accentColor: config.accentColor ?? "#000000",
        fontSans: config.fontSans ?? "Inter",
        fontDisplay: config.fontDisplay ?? "Manrope",
        heroEnabled: config.heroEnabled ?? true,
        projectsEnabled: config.projectsEnabled ?? true,
        aboutEnabled: config.aboutEnabled ?? true,
        skillsEnabled: config.skillsEnabled ?? true,
        contactEnabled: config.contactEnabled ?? true,
        cardStyle: config.cardStyle ?? "borderless",
        animationSpeed: config.animationSpeed ?? "medium",
        logoUrl: config.logoUrl ?? "/logo-new.png",
      });
      setInitialized(true);
    }
  }, [config, initialized]);

  // Fetch media gallery files
  const fetchMedia = async () => {
    setLoadingMedia(true);
    try {
      const res = await fetch("/api/media");
      if (res.ok) {
        const data = await res.json();
        setMediaFiles(data.files || []);
      }
    } catch {
      toast.error("Failed to load media gallery.");
    } finally {
      setLoadingMedia(false);
    }
  };

  useEffect(() => {
    if (activeTab === "media") {
      fetchMedia();
    }
  }, [activeTab]);

  const handleSaveSettings = async () => {
    try {
      await updateConfig(form);
      toast.success("Design settings updated globally! Public site is updated.");
    } catch {
      toast.error("Failed to update configurations.");
    }
  };

  // Image Upload handler
  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        if (res.ok) {
          const data = await res.json();
          uploadedUrls.push(data.url);
        }
      } catch {
        toast.error(`Failed to upload ${file.name}`);
      }
    }

    if (uploadedUrls.length > 0) {
      toast.success(`Uploaded ${uploadedUrls.length} file(s) successfully!`);
      fetchMedia();
    }
    setUploading(false);
  };

  // Copy file URL to Clipboard
  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success("URL copied to clipboard!");
  };

  // Delete media file
  const handleDeleteMedia = async (url: string) => {
    if (!confirm("Are you sure you want to delete this file? This will break any section referencing it.")) return;
    try {
      const res = await fetch(`/api/media?url=${encodeURIComponent(url)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("File deleted successfully.");
        fetchMedia();
      } else {
        toast.error("Failed to delete file.");
      }
    } catch {
      toast.error("An error occurred deleting this file.");
    }
  };

  if (isLoading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "60vh" }}>
        <Loader2 size={24} style={{ color: "var(--color-accent)", animation: "spin 1s linear infinite" }} />
      </div>
    );
  }

  const inputStyle = {
    padding: "0.6rem 0.875rem",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid var(--color-border)",
    borderRadius: "10px",
    color: "var(--color-text-primary)",
    fontSize: "0.9375rem",
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
  };

  return (
    <div style={{ maxWidth: "980px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.875rem", fontWeight: 700, color: "var(--color-text-primary)", letterSpacing: "-0.025em" }}>
            Settings & Design System
          </h1>
          <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
            Manage section toggles, accent colors, global layout styles, and upload media assets.
          </p>
        </div>

        {activeTab === "design" && (
          <button
            onClick={handleSaveSettings}
            disabled={isPending}
            className="btn-primary"
            style={{ opacity: isPending ? 0.7 : 1, display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            {isPending ? <Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> : <Save size={15} />}
            Save Settings
          </button>
        )}
      </div>

      {/* Tabs Menu */}
      <div style={{ display: "flex", gap: "0.25rem", background: "rgba(0,0,0,0.03)", padding: "4px", borderRadius: "10px", width: "fit-content", marginBottom: "2rem" }}>
        <button
          onClick={() => setActiveTab("design")}
          style={{
            padding: "0.5rem 1.25rem",
            border: "none",
            borderRadius: "8px",
            fontSize: "0.875rem",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "design" ? "var(--color-text-primary)" : "transparent",
            color: activeTab === "design" ? "var(--color-bg)" : "var(--color-text-secondary)",
            transition: "all 0.2s ease",
          }}
        >
          Dynamic Styling & Sections
        </button>
        <button
          onClick={() => setActiveTab("media")}
          style={{
            padding: "0.5rem 1.25rem",
            border: "none",
            borderRadius: "8px",
            fontSize: "0.875rem",
            fontWeight: 600,
            cursor: "pointer",
            background: activeTab === "media" ? "var(--color-text-primary)" : "transparent",
            color: activeTab === "media" ? "var(--color-bg)" : "var(--color-text-secondary)",
            transition: "all 0.2s ease",
          }}
        >
          Local Media Library
        </button>
      </div>

      {activeTab === "design" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "2rem" }} className="settings-grid">
          {/* Left Block */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Branding & Logo */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", color: "var(--color-text-primary)" }}>
                Branding & Custom Logo
              </h2>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <div style={{ position: "relative", width: "54px", height: "54px", borderRadius: "50%", overflow: "hidden", border: "1px solid var(--color-border)", background: "var(--color-bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <img 
                    src={form.logoUrl || "/logo.png"} 
                    alt="Logo Preview" 
                    style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }} 
                  />
                </div>
                <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <label htmlFor="logo-url" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.25rem" }}>
                    Navbar Logo / Favicon URL
                  </label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input 
                      id="logo-url" 
                      type="text" 
                      value={form.logoUrl} 
                      onChange={(e) => setForm((p) => ({ ...p, logoUrl: e.target.value }))} 
                      placeholder="/logo.png" 
                      style={inputStyle}
                    />
                    <label style={{ 
                      display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "0 1rem", 
                      background: "rgba(0,0,0,0.06)", border: "1px solid var(--color-border)", borderRadius: "10px", 
                      cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, whiteSpace: "nowrap",
                      color: "var(--color-text-primary)", transition: "all 0.2s ease"
                    }} className="btn-ghost">
                      {uploading ? "..." : "Upload Logo"}
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={async (e) => {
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
                            if (res.ok) {
                              const data = await res.json();
                              setForm(p => ({ ...p, logoUrl: data.url }));
                              toast.success("Logo uploaded successfully!");
                            } else {
                              toast.error("Upload failed.");
                            }
                          } catch {
                            toast.error("Upload error.");
                          } finally {
                            setUploading(false);
                          }
                        }} 
                        style={{ display: "none" }} 
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Theme Config */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", color: "var(--color-text-primary)" }}>
                <Palette size={16} /> Central Theme Configurator
              </h2>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", marginBottom: "1.5rem" }} className="themes-grid">
                {[
                  { id: "beige", label: " Dreamy Beige", color: "#f1f1ee", desc: "Minimalist warm grain print" },
                  { id: "dark", label: " Sleek Charcoal", color: "#121212", desc: "Dark high-contrast portfolio" },
                  { id: "glassmorphism", label: " Frosted Glass", color: "rgba(240,240,240,0.5)", desc: "Soft borders & blurry shadows" },
                  { id: "monochrome", label: " Monochrome Flat", color: "#ffffff", desc: "Black & white editorial layout" },
                ].map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setForm(p => ({ ...p, theme: t.id }))}
                    style={{
                      border: form.theme === t.id ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
                      borderRadius: "12px",
                      padding: "1rem",
                      cursor: "pointer",
                      background: t.id === "dark" ? "#1e1e1e" : "rgba(255,255,255,0.03)",
                      transition: "all 0.2s ease-out",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: t.color, border: "1px solid rgba(0,0,0,0.1)" }} />
                      <div style={{ fontSize: "0.875rem", fontWeight: 600, color: t.id === "dark" ? "#fff" : "var(--color-text-primary)" }}>{t.label}</div>
                    </div>
                    <div style={{ fontSize: "0.75rem", color: t.id === "dark" ? "#888" : "var(--color-text-muted)" }}>{t.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                    Accent Hex Color
                  </label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input
                      type="color"
                      value={form.accentColor}
                      onChange={(e) => setForm(p => ({ ...p, accentColor: e.target.value }))}
                      style={{ width: "42px", height: "42px", border: "1px solid var(--color-border)", borderRadius: "8px", cursor: "pointer", padding: "1px" }}
                    />
                    <input
                      type="text"
                      value={form.accentColor}
                      onChange={(e) => setForm(p => ({ ...p, accentColor: e.target.value }))}
                      style={inputStyle}
                      placeholder="#000000"
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                    Animation Intensity
                  </label>
                  <select
                    value={form.animationSpeed}
                    onChange={(e) => setForm(p => ({ ...p, animationSpeed: e.target.value }))}
                    style={inputStyle}
                  >
                    <option value="slow">Low (Highly subtle)</option>
                    <option value="medium">Medium (Bouncy springs)</option>
                    <option value="fast">High (Expressive tilt & reveal)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Typography */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", color: "var(--color-text-primary)" }}>
                Typography Tokens
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Sans-Serif Font (Body)</label>
                  <input
                    type="text"
                    value={form.fontSans}
                    onChange={(e) => setForm(p => ({ ...p, fontSans: e.target.value }))}
                    style={inputStyle}
                    placeholder="Inter"
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>Display Font (Titles)</label>
                  <input
                    type="text"
                    value={form.fontDisplay}
                    onChange={(e) => setForm(p => ({ ...p, fontDisplay: e.target.value }))}
                    style={inputStyle}
                    placeholder="Manrope"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Block */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Section visibility control */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", color: "var(--color-text-primary)" }}>
                <ToggleLeft size={16} /> Module Visibility
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { id: "heroEnabled", label: "Hero Banner", desc: "Top splash smudged name title" },
                  { id: "projectsEnabled", label: "Featured Projects", desc: "3-column interactive project mockups" },
                  { id: "aboutEnabled", label: "About Tammy", desc: "Bio details & metrics counters" },
                  { id: "skillsEnabled", label: "Skills Separator", desc: "Spring physics skill grid tickers" },
                  { id: "contactEnabled", label: "Contact Form & Footer", desc: "Email submission & dynamic socials" },
                ].map((s) => (
                  <label
                    key={s.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      padding: "0.625rem",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.02)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-primary)" }}>{s.label}</div>
                      <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>{s.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={(form as any)[s.id]}
                      onChange={(e) => setForm(p => ({ ...p, [s.id]: e.target.checked }))}
                      style={{ width: "18px", height: "18px", accentColor: "var(--color-accent)" }}
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Project Card Style picker */}
            <div className="card" style={{ padding: "1.75rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", color: "var(--color-text-primary)" }}>
                <Layout size={16} /> Card Layout variations
              </h2>
              <label style={{ display: "block", fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                Select visual card styling:
              </label>
              <select
                value={form.cardStyle}
                onChange={(e) => setForm(p => ({ ...p, cardStyle: e.target.value }))}
                style={inputStyle}
              >
                <option value="borderless">Borderless Card (Screenshots flat layout)</option>
                <option value="glassmorphic"> Frosted Glass (Blur boundaries)</option>
                <option value="dynamic-3d">Dynamic 3D Card (Elevated shadows & tilt)</option>
                <option value="compact">Compact Grid Card (Small compact lists)</option>
              </select>
              <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.5rem", lineHeight: 1.4 }}>
                This controls the border-radius, frosted glass transparency, drop shadows, and tilt behavior of your projects grid dynamically!
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Media Library Tab */
        <div className="card" style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", color: "var(--color-text-primary)" }}>
            <ImageIcon size={18} /> Asset Manager & Media Library
          </h2>

          {/* Uploader Box */}
          <div
            style={{
              border: "2px dashed var(--color-border)",
              borderRadius: "16px",
              padding: "2.5rem 1.5rem",
              textAlign: "center",
              cursor: "pointer",
              background: "rgba(255,255,255,0.02)",
              transition: "border-color 0.2s ease",
              marginBottom: "2rem",
            }}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => document.getElementById("media-upload-input")?.click()}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
              <div style={{ width: "3.5rem", height: "3.5rem", borderRadius: "50%", background: "rgba(0,0,0,0.04)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {uploading ? <Loader2 size={24} style={{ animation: "spin 1s linear infinite" }} /> : <Upload size={24} />}
              </div>
              <div>
                <span style={{ fontSize: "0.9375rem", fontWeight: 600, color: "var(--color-text-primary)" }}>
                  {uploading ? "Uploading files..." : "Click to upload files"}
                </span>
                <p style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.25rem" }}>
                  Supports PNG, JPG, JPEG, SVG, and animated GIFs
                </p>
              </div>
            </div>
            <input
              id="media-upload-input"
              type="file"
              multiple
              accept="image/*,image/gif"
              style={{ display: "none" }}
              onChange={handleMediaUpload}
              disabled={uploading}
            />
          </div>

          {/* Files Grid */}
          {loadingMedia ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "4rem 0" }}>
              <Loader2 size={24} style={{ animation: "spin 1s linear infinite", color: "var(--color-accent)" }} />
            </div>
          ) : mediaFiles.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--color-text-muted)" }}>
              No images uploaded in your /public/uploads/ folder.
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }} className="media-grid">
              {mediaFiles.map((file) => (
                <div
                  key={file}
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "rgba(255,255,255,0.03)",
                    position: "relative",
                  }}
                  className="media-item"
                >
                  <div style={{ position: "relative", height: "130px", width: "100%", background: "var(--color-bg-secondary)" }}>
                    <img
                      src={file}
                      alt="Uploaded media"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: "0.75rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                    <div style={{ fontSize: "0.75rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "var(--color-text-secondary)" }}>
                      {file.replace("/uploads/", "")}
                    </div>
                    <div style={{ display: "flex", gap: "0.25rem" }}>
                      <button
                        title="Copy relative URL"
                        onClick={() => handleCopyUrl(file)}
                        style={{ border: "none", background: "none", cursor: "pointer", color: "var(--color-text-muted)", padding: "4px" }}
                      >
                        <Clipboard size={14} />
                      </button>
                      <button
                        title="Delete asset"
                        onClick={() => handleDeleteMedia(file)}
                        style={{ border: "none", background: "none", cursor: "pointer", color: "#f87171", padding: "4px" }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @media (max-width: 768px) {
          .settings-grid { grid-template-columns: 1fr !important; }
          .media-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .media-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
