import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import { formatDate } from "@/lib/utils";
import { Mail, Clock, CheckCircle } from "lucide-react";

export const metadata: Metadata = { title: "Messages" };

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 700, color: "var(--color-text-primary)" }}>Messages</h1>
          {unread > 0 && (
            <span style={{ padding: "0.2rem 0.625rem", background: "rgba(239,68,68,0.2)", color: "#f87171", borderRadius: "100px", fontSize: "0.75rem", fontWeight: 600 }}>
              {unread} unread
            </span>
          )}
        </div>
        <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "0.25rem" }}>
          {messages.length} total messages from your contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="card" style={{ padding: "4rem", textAlign: "center" }}>
          <Mail size={32} style={{ color: "var(--color-text-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--color-text-muted)" }}>No messages yet.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {messages.map((m: typeof messages[0]) => (
            <div
              key={m.id}
              className="card"
              style={{
                padding: "1.5rem",
                borderLeft: !m.read ? "3px solid var(--color-accent)" : "3px solid transparent",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "0.875rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--color-text-primary)" }}>{m.name}</span>
                    {!m.read && <span style={{ fontSize: "0.65rem", padding: "0.15rem 0.5rem", background: "rgba(99,102,241,0.2)", color: "#818cf8", borderRadius: "100px", fontWeight: 600 }}>NEW</span>}
                  </div>
                  <a href={`mailto:${m.email}`} style={{ fontSize: "0.875rem", color: "var(--color-accent-hover)", textDecoration: "none" }}>{m.email}</a>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>
                  <Clock size={13} /> {formatDate(m.createdAt)}
                </div>
              </div>
              {m.subject && (
                <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-text-primary)", marginBottom: "0.5rem" }}>
                  Re: {m.subject}
                </div>
              )}
              <p style={{ fontSize: "0.9rem", color: "var(--color-text-secondary)", lineHeight: 1.7 }}>{m.message}</p>
              <div style={{ marginTop: "1rem", display: "flex", gap: "0.75rem" }}>
                <a
                  href={`mailto:${m.email}?subject=Re: ${m.subject ?? "Your message"}`}
                  className="btn-primary"
                  style={{ padding: "0.5rem 1.125rem", fontSize: "0.8125rem" }}
                >
                  <Mail size={13} /> Reply
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
