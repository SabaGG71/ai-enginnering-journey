import { useT } from "../i18n/useLanguage";

const TECH_STACK = ["React", "Next.js", "TypeScript", "Tailwind CSS", "WordPress"];

export function HeroSection() {
  const { t } = useT();
  const h = t.hero;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid"
      style={{ backgroundColor: "#05050a" }}
    >
      {/* Glow orbs */}
      <div className="orb" style={{ width: 600, height: 600, top: "10%", left: "50%", transform: "translateX(-50%)", background: "rgba(124, 58, 237, 0.12)", animationDelay: "0s" }} />
      <div className="orb" style={{ width: 400, height: 400, bottom: "10%", left: "10%", background: "rgba(6, 182, 212, 0.08)", animationDelay: "2s" }} />
      <div className="orb" style={{ width: 300, height: 300, top: "20%", right: "10%", background: "rgba(16, 185, 129, 0.07)", animationDelay: "4s" }} />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 mb-8"
          style={{ background: "rgba(124, 58, 237, 0.1)", border: "1px solid rgba(124, 58, 237, 0.3)", borderRadius: 9999, padding: "6px 16px" }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", display: "inline-block", animation: "glow-pulse 2s ease-in-out infinite" }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#a78bfa", letterSpacing: "0.08em", fontWeight: 600 }}>
            {h.badge}
          </span>
        </div>

        {/* Main title */}
        <h1 style={{ fontSize: "clamp(48px, 8vw, 96px)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 24 }}>
          <span style={{ color: "#f1f5f9" }}>{h.title1}</span>
          <br />
          <span className="gradient-text">{h.title2}</span>
        </h1>

        {/* Subtitle */}
        <p style={{ fontSize: "clamp(16px, 2.5vw, 20px)", color: "#64748b", maxWidth: 600, margin: "0 auto 48px", lineHeight: 1.7 }}>
          {h.subtitle}
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          {h.stats.map((stat) => (
            <div key={stat.label} className="glass" style={{ padding: "12px 24px", borderRadius: 12, textAlign: "center", minWidth: 110 }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#a78bfa", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1, marginBottom: 4 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 11, color: "#475569", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#roadmap"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 10, background: "linear-gradient(135deg, #7c3aed, #06b6d4)", color: "#fff", fontWeight: 600, fontSize: 15, textDecoration: "none", transition: "opacity 0.2s, transform 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.85"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >
            <span>{h.cta}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <a
            href="#resources"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontWeight: 600, fontSize: 15, textDecoration: "none", transition: "border-color 0.2s, color 0.2s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,58,237,0.4)"; (e.currentTarget as HTMLElement).style.color = "#f1f5f9"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLElement).style.color = "#94a3b8"; }}
          >
            {h.ctaSecondary}
          </a>
        </div>

        {/* Stack tags */}
        <div style={{ marginTop: 64, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, color: "#475569" }}>{h.stackLabel}</span>
          {TECH_STACK.map((tech) => (
            <span key={tech} className="code-tag">{tech}</span>
          ))}
          <span style={{ fontSize: 13, color: "#475569" }}>{h.stackSuffix}</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-10 left-1/2"
        style={{ transform: "translateX(-50%)", animation: "float 2.5s ease-in-out infinite", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
      >
        <span style={{ fontSize: 11, color: "#334155", letterSpacing: "0.1em", textTransform: "uppercase" }}>{h.scrollLabel}</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 3v14M4 13l6 6 6-6" stroke="#7c3aed" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
