
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import {
  LayoutDashboard,
  Briefcase,
  BookOpen,
  Zap,
  MessageSquare,
  Eye,
  ChevronRight,
  Settings,
  Layers,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/hero", label: "Hero Section", icon: Zap },
  { href: "/admin/projects", label: "Projects", icon: Briefcase },
  { href: "/admin/blog", label: "Blog Posts", icon: BookOpen },
  { href: "/admin/skills", label: "Skills", icon: Layers },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: "240px",
        flexShrink: 0,
        background: "var(--color-bg-secondary)",
        borderRight: "1px solid var(--color-border)",
        display: "flex",
        flexDirection: "column",
        padding: "1.5rem 1rem",
        minHeight: "100dvh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div style={{ marginBottom: "2rem", paddingLeft: "0.5rem" }}>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.125rem",
            fontWeight: 700,
            color: "var(--color-text-primary)",
            textDecoration: "none",
            letterSpacing: "-0.02em",
          }}
        >
          SC<span style={{ color: "var(--color-accent)" }}>.</span>
        </Link>
        <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginTop: "0.125rem" }}>
          Admin Dashboard
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href) && pathname !== "/admin";
          const activeExact = exact && pathname === href;
          const active = isActive || activeExact;

          return (
            <Link
              key={href}
              href={href}
              className={`admin-sidebar-item ${active ? "active" : ""}`}
              id={`admin-nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* View site + user */}
      <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <Link
          href="/"
          target="_blank"
          className="admin-sidebar-item"
          style={{ fontSize: "0.825rem" }}
        >
          <Eye size={14} /> View Live Site
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", paddingLeft: "0.5rem" }}>
          {typeof window !== "undefined" && 
          process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && 
          process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY !== "pk_test_..." &&
          !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes("...") ? (
            <UserButton />
          ) : (
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "var(--color-accent, #3b82f6)",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
              title="Clerk auth not configured (Mocking Active)"
            >
              AD
            </div>
          )}
          <span style={{ fontSize: "0.8rem", color: "var(--color-text-secondary)" }}>Account</span>
        </div>
      </div>
    </aside>
  );
}
