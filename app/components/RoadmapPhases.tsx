import { useT } from "../i18n/useLanguage";
import type { Phase, PhaseResource } from "../i18n/translations";

type ResourceType = PhaseResource["type"];

const typeColors: Record<ResourceType, { bg: string; text: string }> = {
  course: { bg: "rgba(124, 58, 237, 0.15)", text: "#a78bfa" },
  book: { bg: "rgba(6, 182, 212, 0.15)", text: "#67e8f9" },
  video: { bg: "rgba(239, 68, 68, 0.15)", text: "#fca5a5" },
  tool: { bg: "rgba(16, 185, 129, 0.15)", text: "#6ee7b7" },
  platform: { bg: "rgba(245, 158, 11, 0.15)", text: "#fde68a" },
};

export function RoadmapPhases() {
  const { t } = useT();
  const r = t.roadmap;

  return (
    <section id="roadmap" style={{ backgroundColor: "#05050a", padding: "80px 0 120px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <span
            className="badge"
            style={{ background: "rgba(124, 58, 237, 0.1)", border: "1px solid rgba(124, 58, 237, 0.3)", color: "#a78bfa", marginBottom: 16, display: "inline-flex" }}
          >
            {r.badge}
          </span>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#f1f5f9", marginBottom: 16 }}>
            {r.title}
          </h2>
          <p style={{ color: "#64748b", fontSize: 18, maxWidth: 500, margin: "0 auto" }}>
            {r.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: 23, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #7c3aed, #06b6d4, #10b981)", opacity: 0.3 }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            {r.phases.map((phase) => (
              <PhaseCard key={phase.id} phase={phase} labels={{ topics: r.topicsLabel, resources: r.resourcesLabel, milestone: r.milestoneLabel, advantage: r.advantageLabel }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface Labels {
  topics: string;
  resources: string;
  milestone: string;
  advantage: string;
}

function PhaseCard({ phase, labels }: { phase: Phase; labels: Labels }) {
  return (
    <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
      {/* Phase marker */}
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          className="phase-number"
          style={{ background: phase.bgColor, border: `2px solid ${phase.accentColor}`, color: phase.color, fontSize: 18 }}
        >
          {phase.icon}
        </div>
      </div>

      {/* Card */}
      <div
        className="glass glass-hover"
        style={{ flex: 1, borderRadius: 16, padding: "28px 32px", borderColor: `rgba(${hexToRgb(phase.accentColor)}, 0.15)` }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <span className="badge" style={{ background: phase.bgColor, border: `1px solid ${phase.accentColor}40`, color: phase.color, fontSize: 10 }}>
                Phase {phase.id}
              </span>
              <span style={{ fontSize: 12, color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>
                {phase.subtitle}
              </span>
            </div>
            <h3 style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.01em" }}>
              {phase.title}
            </h3>
          </div>
          <div style={{ background: phase.bgColor, border: `1px solid ${phase.accentColor}30`, borderRadius: 8, padding: "6px 14px", color: phase.color, fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", whiteSpace: "nowrap" }}>
            ⏱ {phase.duration}
          </div>
        </div>

        {/* Description */}
        <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.65, marginBottom: 24 }}>
          {phase.description}
        </p>

        {/* Advantage */}
        {phase.advantage && (
          <div style={{ background: "rgba(16, 185, 129, 0.06)", border: "1px solid rgba(16, 185, 129, 0.2)", borderRadius: 10, padding: "12px 16px", marginBottom: 24, display: "flex", alignItems: "flex-start", gap: 10 }}>
            <span style={{ fontSize: 16, marginTop: 1 }}>💡</span>
            <p style={{ fontSize: 13, color: "#6ee7b7", margin: 0, lineHeight: 1.5 }}>
              <strong style={{ color: "#34d399" }}>{labels.advantage}:</strong> {phase.advantage}
            </p>
          </div>
        )}

        {/* Topics */}
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: 11, color: "#475569", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            {labels.topics}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 6 }}>
            {phase.topics.map((topic) => (
              <div key={topic} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#94a3b8", lineHeight: 1.5 }}>
                <span style={{ color: phase.color, marginTop: 4, flexShrink: 0 }}>▸</span>
                {topic}
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 11, color: "#475569", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>
            {labels.resources}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {phase.resources.map((r) => {
              const colors = typeColors[r.type];
              return (
                <span
                  key={r.name}
                  style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 6, background: colors.bg, color: colors.text, fontSize: 12, fontWeight: 500, border: `1px solid ${colors.text}25` }}
                >
                  <span style={{ opacity: 0.7, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "'JetBrains Mono', monospace" }}>
                    {r.type}
                  </span>
                  {r.name}
                </span>
              );
            })}
          </div>
        </div>

        {/* Milestone */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "flex-start", gap: 10 }}>
          <span style={{ fontSize: 15 }}>🎯</span>
          <div>
            <span style={{ fontSize: 11, color: "#475569", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", display: "block", marginBottom: 3 }}>
              {labels.milestone}
            </span>
            <span style={{ fontSize: 13, color: "#64748b" }}>{phase.milestone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "124, 58, 237";
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}
