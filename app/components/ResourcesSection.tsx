import { useT } from "../i18n/useLanguage";

export function ResourcesSection() {
  const { t } = useT();
  const res = t.resources;
  const tl = t.timeline;

  return (
    <>
      {/* Timeline */}
      <section
        id="timeline"
        style={{ backgroundColor: "#07070f", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "80px 24px" }}
      >
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge" style={{ background: "rgba(6, 182, 212, 0.1)", border: "1px solid rgba(6, 182, 212, 0.3)", color: "#67e8f9", marginBottom: 16, display: "inline-flex" }}>
              {tl.badge}
            </span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
              {tl.title}
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
            {tl.items.map((item, i) => (
              <div key={item.period} className="glass glass-hover" style={{ borderRadius: 12, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${item.color}20`, border: `2px solid ${item.color}50`, color: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, flexShrink: 0, fontFamily: "'JetBrains Mono', monospace" }}>
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontSize: 11, color: item.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, marginBottom: 3 }}>{item.period}</div>
                  <div style={{ fontSize: 14, color: "#94a3b8" }}>{item.tasks}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section id="resources" style={{ backgroundColor: "#05050a", padding: "80px 24px 120px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="badge" style={{ background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "#6ee7b7", marginBottom: 16, display: "inline-flex" }}>
              {res.badge}
            </span>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
              {res.title}
            </h2>
            <p style={{ color: "#64748b", fontSize: 16, marginTop: 12 }}>{res.subtitle}</p>
          </div>

          {/* Books */}
          <div style={{ marginBottom: 64 }}>
            <SectionLabel label={res.booksLabel} color="#a78bfa" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16, marginTop: 20 }}>
              {res.books.map((book) => (
                <div key={book.title} className="glass glass-hover" style={{ borderRadius: 14, padding: "22px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <h4 style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.3, maxWidth: "75%" }}>{book.title}</h4>
                    <span style={{ fontSize: 10, fontWeight: 700, color: book.tagColor, background: book.tagBg, padding: "3px 8px", borderRadius: 6, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                      {book.tag}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#475569", marginBottom: 10, fontFamily: "'JetBrains Mono', monospace" }}>by {book.author}</div>
                  <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.5 }}>{book.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube */}
          <div style={{ marginBottom: 64 }}>
            <SectionLabel label={res.youtubeLabel} color="#f43f5e" />
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
              {res.youtube.map((ch) => (
                <div key={ch.name} className="glass glass-hover" style={{ borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: "rgba(244, 63, 94, 0.12)", border: "1px solid rgba(244, 63, 94, 0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                    ▶
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 15 }}>{ch.name}</span>
                      <span style={{ fontSize: 11, color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>{ch.sub}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>{ch.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div style={{ marginBottom: 64 }}>
            <SectionLabel label={res.platformsLabel} color="#06b6d4" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12, marginTop: 20 }}>
              {res.platforms.map((p) => (
                <div key={p.name} className="glass glass-hover" style={{ borderRadius: 12, padding: "18px 20px", borderColor: p.highlight ? "rgba(124, 58, 237, 0.25)" : undefined, position: "relative" }}>
                  {p.highlight && (
                    <div style={{ position: "absolute", top: 12, right: 12, width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 6px #10b981" }} />
                  )}
                  <h4 style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 15, marginBottom: 8 }}>{p.name}</h4>
                  <p style={{ fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.5 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Community */}
          <div style={{ marginBottom: 64 }}>
            <SectionLabel label={res.communityLabel} color="#f59e0b" />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
              {res.communities.map((c) => (
                <div key={c.name} className="glass glass-hover" style={{ borderRadius: 10, padding: "14px 18px" }}>
                  <div style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 14, marginBottom: 4 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: "#475569" }}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div style={{ background: "linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(6, 182, 212, 0.08))", border: "1px solid rgba(124, 58, 237, 0.2)", borderRadius: 20, padding: "48px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(124, 58, 237, 0.08)", filter: "blur(40px)", pointerEvents: "none" }} />
            <h3 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: "#f1f5f9", marginBottom: 16, letterSpacing: "-0.02em" }}>
              {res.cta.title}
            </h3>
            <p style={{ color: "#64748b", fontSize: 16, maxWidth: 520, margin: "0 auto 32px", lineHeight: 1.65 }}>
              {res.cta.subtitle}{" "}
              <strong style={{ color: "#a78bfa" }}>Full-Stack AI Engineer.</strong>
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 32 }}>
              {res.cta.highlights.map((item) => (
                <span key={item} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#94a3b8" }}>
                  {item}
                </span>
              ))}
            </div>
            <a
              href="#roadmap"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 36px", borderRadius: 10, background: "linear-gradient(135deg, #7c3aed, #06b6d4)", color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none" }}
            >
              {res.cta.button}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionLabel({ label, color }: { label: string; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}` }} />
    </div>
  );
}
