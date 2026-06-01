"use client";

import { useState } from "react";
import { Send, MapPin, Mail, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import RevealOnScroll from "@/components/animations/RevealOnScroll";
import TextReveal from "@/components/animations/TextReveal";
import MagneticButton from "@/components/animations/MagneticButton";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    padding: "0.75rem 1rem",
    background: "rgba(255,255,255,0.5)",
    border: `1.5px solid ${focusedField === field ? "rgba(0, 0, 0, 0.4)" : "var(--color-border)"}`,
    borderRadius: "10px",
    color: "var(--color-text-primary)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease",
    boxShadow: focusedField === field ? "0 0 0 3px rgba(0, 0, 0, 0.04)" : "none",
    transform: focusedField === field ? "translateY(-1px)" : "none",
  });

  const labelStyle = (field: string): React.CSSProperties => ({
    display: "block",
    fontSize: "0.8125rem",
    fontWeight: 600,
    color: focusedField === field ? "#000000" : "var(--color-text-secondary)",
    marginBottom: "0.5rem",
    transition: "color 0.3s ease, transform 0.2s ease",
    transform: focusedField === field ? "translateX(2px)" : "none",
  });

  return (
    <section id="contact" className="section-padding" style={{ background: "var(--color-bg-secondary)" }}>
      <div className="container-tight">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "5rem",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <RevealOnScroll>
            <motion.span
              className="section-label"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              Contact
            </motion.span>
            <TextReveal
              text="Let's build something remarkable"
              as="h2"
              className="heading-lg"
              style={{ marginBottom: "1.25rem" }}
              delay={0.1}
            />
            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Have a project in mind, or just want to say hello? I&apos;m always open to discussing
              new opportunities and ideas.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                { icon: Mail, label: "Email", value: "sandeep@example.com", href: "mailto:sandeep@example.com" },
                { icon: MapPin, label: "Location", value: "India 🇮🇳", href: null },
                { icon: MessageSquare, label: "Response time", value: "Within 24 hours", href: null },
              ].map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "10px",
                      background: "rgba(0, 0, 0, 0.05)",
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#000000",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </motion.div>
                  <div>
                    <div style={{ fontSize: "0.75rem", color: "var(--color-text-muted)", marginBottom: "0.125rem" }}>
                      {label}
                    </div>
                    {href ? (
                      <a href={href} style={{ color: "var(--color-text-primary)", fontSize: "0.9375rem", fontWeight: 500, textDecoration: "none" }}>
                        {value}
                      </a>
                    ) : (
                      <span style={{ color: "var(--color-text-primary)", fontSize: "0.9375rem", fontWeight: 500 }}>
                        {value}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Right: Form */}
          <RevealOnScroll delay={0.15}>
            <motion.form
              id="contact-form"
              onSubmit={handleSubmit}
              className="card"
              style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}
              initial={{ opacity: 0, y: 30, rotateX: -5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                {(["name", "email"] as const).map((field) => (
                  <div key={field}>
                    <label
                      htmlFor={`contact-${field}`}
                      style={labelStyle(field)}
                    >
                      {field.charAt(0).toUpperCase() + field.slice(1)} *
                    </label>
                    <input
                      id={`contact-${field}`}
                      type={field === "email" ? "email" : "text"}
                      value={form[field]}
                      onChange={(e) => setForm((p) => ({ ...p, [field]: e.target.value }))}
                      required
                      placeholder={field === "email" ? "you@example.com" : "Your name"}
                      style={inputStyle(field)}
                      onFocus={() => setFocusedField(field)}
                      onBlur={() => setFocusedField(null)}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label htmlFor="contact-subject" style={labelStyle("subject")}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Project collaboration, Freelance work..."
                  style={inputStyle("subject")}
                  onFocus={() => setFocusedField("subject")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <div>
                <label htmlFor="contact-message" style={labelStyle("message")}>
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  style={{
                    ...inputStyle("message"),
                    resize: "vertical",
                    fontFamily: "inherit",
                  }}
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>

              <MagneticButton strength={0.15} style={{ width: "100%" }}>
                <motion.button
                  type="submit"
                  disabled={loading}
                  className="btn-primary"
                  whileTap={{ scale: 0.97 }}
                  whileHover={{ boxShadow: "0 6px 20px rgba(0, 0, 0, 0.15)" }}
                  style={{ justifyContent: "center", opacity: loading ? 0.7 : 1, width: "100%" }}
                >
                  {loading ? (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      style={{ display: "inline-block" }}
                    >
                      ⏳
                    </motion.span>
                  ) : (
                    <>Send message <Send size={15} /></>
                  )}
                </motion.button>
              </MagneticButton>
            </motion.form>
          </RevealOnScroll>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; } }
      `}</style>
    </section>
  );
}
