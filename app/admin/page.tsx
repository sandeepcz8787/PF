import { prisma, deserializeTags } from "@/lib/prisma";
import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, BookOpen, MessageSquare, Users, ArrowRight, TrendingUp, Layers } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboardPage() {
  const [projectCount, blogCount, messageCount, unreadCount, skillCount] = await Promise.all([
    prisma.project.count(),
    prisma.blogPost.count(),
    prisma.contactMessage.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.skill.count(),
  ]);

  const recentProjectsRaw = await prisma.project.findMany({ take: 5, orderBy: { createdAt: "desc" } });
  const recentProjects = recentProjectsRaw.map((p) => deserializeTags(p));
  const recentMessages = await prisma.contactMessage.findMany({ take: 5, orderBy: { createdAt: "desc" } });

  const stats = [
    { label: "Total Projects", value: projectCount, icon: Briefcase, href: "/admin/projects", color: "rgba(99,102,241,0.15)", accent: "#818cf8" },
    { label: "Blog Posts", value: blogCount, icon: BookOpen, href: "/admin/blog", color: "rgba(16,185,129,0.12)", accent: "#34d399" },
    { label: "Skills Inventory", value: skillCount, icon: Layers, href: "/admin/skills", color: "rgba(139,92,246,0.12)", accent: "#a78bfa" },
    { label: "Messages", value: messageCount, icon: MessageSquare, href: "/admin/messages", color: "rgba(245,158,11,0.12)", accent: "#fbbf24" },
    { label: "Unread Messages", value: unreadCount, icon: TrendingUp, href: "/admin/messages", color: "rgba(239,68,68,0.12)", accent: "#f87171" },
  ];

  return (
    <div>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.875rem", fontWeight: 700, color: "var(--color-text-primary)", letterSpacing: "-0.025em" }}>
          Dashboard
        </h1>
        <p style={{ color: "var(--color-text-secondary)", marginTop: "0.25rem" }}>
          Manage your portfolio content from here.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1rem", marginBottom: "2.5rem" }} className="stats-grid">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} style={{ textDecoration: "none" }}>
            <div
              className="card stat-card"
              style={{ padding: "1.5rem", cursor: "pointer", height: "100%" }}
            >
              <div style={{ width: "2.25rem", height: "2.25rem", borderRadius: "10px", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem", color: s.accent }}>
                <s.icon size={18} />
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--color-text-primary)", letterSpacing: "-0.04em" }}>{s.value}</div>
              <div style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)", marginTop: "0.25rem" }}>{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Two columns */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }} className="dash-cols">
        {/* Recent Projects */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--color-text-primary)" }}>Recent Projects</h2>
            <Link href="/admin/projects" style={{ fontSize: "0.8125rem", color: "var(--color-accent-hover)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.25rem" }}>
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {recentProjects.map((p: typeof recentProjects[0]) => (
              <Link key={p.id} href={`/admin/projects/${p.id}`} className="recent-project-link" style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.625rem", borderRadius: "8px" }}>
                <div>
                  <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-text-primary)" }}>{p.title}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)" }}>{p.tags.slice(0, 2).join(", ")}</div>
                </div>
                <span style={{ fontSize: "0.7rem", padding: "0.2rem 0.5rem", borderRadius: "100px", background: p.published ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.05)", color: p.published ? "#34d399" : "var(--color-text-muted)", fontWeight: 500 }}>
                  {p.published ? "Live" : "Draft"}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--color-text-primary)" }}>
              Recent Messages
              {unreadCount > 0 && (
                <span style={{ marginLeft: "0.5rem", padding: "0.1rem 0.5rem", background: "rgba(239,68,68,0.2)", color: "#f87171", borderRadius: "100px", fontSize: "0.7rem", fontWeight: 600 }}>
                  {unreadCount} new
                </span>
              )}
            </h2>
            <Link href="/admin/messages" style={{ fontSize: "0.8125rem", color: "var(--color-accent-hover)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.25rem" }}>
              View all <ArrowRight size={13} />
            </Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {recentMessages.length === 0 ? (
              <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem" }}>No messages yet.</p>
            ) : recentMessages.map((m: typeof recentMessages[0]) => (
              <div key={m.id} style={{ padding: "0.625rem", borderRadius: "8px", background: !m.read ? "rgba(99,102,241,0.05)" : "transparent", border: !m.read ? "1px solid rgba(99,102,241,0.1)" : "1px solid transparent" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--color-text-primary)" }}>{m.name}</span>
                  {!m.read && <span style={{ fontSize: "0.65rem", padding: "0.15rem 0.4rem", background: "rgba(99,102,241,0.2)", color: "#818cf8", borderRadius: "100px", fontWeight: 600 }}>NEW</span>}
                </div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>{m.subject}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)", marginTop: "0.25rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.message.slice(0, 60)}...</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .stat-card {
          transition: transform 0.2s ease-out !important;
        }
        .stat-card:hover {
          transform: translateY(-3px) !important;
          border-color: var(--color-accent) !important;
        }
        .recent-project-link {
          transition: background 0.2s ease !important;
        }
        .recent-project-link:hover {
          background: rgba(255,255,255,0.04) !important;
        }
        @media (max-width: 900px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } .dash-cols { grid-template-columns: 1fr !important; } }
        @media (max-width: 500px) { .stats-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}
