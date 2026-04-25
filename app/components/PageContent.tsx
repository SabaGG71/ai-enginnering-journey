import { Link, useLocation } from "react-router";
import { HeroSection } from "./HeroSection";
import { RoadmapPhases } from "./RoadmapPhases";
import { ResourcesSection } from "./ResourcesSection";
import { useT } from "../i18n/useLanguage";

export function PageContent() {
  const { t, lang } = useT();
  const location = useLocation();
  const isKa = lang === "ka";
  const prefix = isKa ? "/ka" : "";

  return (
    <div style={{ backgroundColor: "#05050a", minHeight: "100vh" }}>
      {/* Navigation */}
      <nav
        className="nav-blur"
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", height: 60 }}
      >
        <a href={prefix + "#hero"} style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #7c3aed, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff" }}>
            AI
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#f1f5f9", letterSpacing: "-0.01em" }}>
            {t.nav.brand}
          </span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {t.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{ padding: "6px 14px", borderRadius: 8, fontSize: 14, color: "#64748b", textDecoration: "none", fontWeight: 500, transition: "color 0.2s, background 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#f1f5f9"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#64748b"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              {link.label}
            </a>
          ))}
          <Link
            to={`${prefix}/job`}
            style={{ padding: "6px 14px", borderRadius: 8, fontSize: 14, textDecoration: "none", fontWeight: 600, transition: "color 0.2s, background 0.2s", background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#fbbf24", display: "flex", alignItems: "center", gap: 6 }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.2)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.1)"; }}
          >
            🎯 {isKa ? "სამიზნე Job" : "Target Job"}
          </Link>

          <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.08)", margin: "0 8px" }} />

          <LanguageToggle currentLang={lang} currentPath={location.pathname} />
        </div>
      </nav>

      <div style={{ paddingTop: 60 }}>
        <HeroSection />
        <RoadmapPhases />
        <ResourcesSection />
      </div>

      <footer style={{ backgroundColor: "#03030a", borderTop: "1px solid rgba(255,255,255,0.04)", padding: "32px 24px", textAlign: "center" }}>
        <p style={{ color: "#334155", fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>
          {t.footer.line1}
        </p>
        <p style={{ color: "#1e293b", fontSize: 12, marginTop: 6 }}>
          {t.footer.line2}
        </p>
      </footer>
    </div>
  );
}

function LanguageToggle({ currentLang, currentPath }: { currentLang: "en" | "ka"; currentPath: string }) {
  const enPath = currentPath.startsWith("/ka")
    ? currentPath.replace(/^\/ka/, "") || "/"
    : currentPath;

  const kaPath = currentPath.startsWith("/ka")
    ? currentPath
    : "/ka" + (currentPath === "/" ? "" : currentPath);

  const activeStyle = { background: "rgba(124, 58, 237, 0.25)", color: "#a78bfa" };
  const inactiveStyle = { background: "transparent", color: "#475569" };

  return (
    <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden", fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
      <Link to={enPath} style={{ padding: "5px 12px", textDecoration: "none", transition: "background 0.15s, color 0.15s", ...(currentLang === "en" ? activeStyle : inactiveStyle) }}>
        EN
      </Link>
      <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.08)" }} />
      <Link to={kaPath} style={{ padding: "5px 12px", textDecoration: "none", transition: "background 0.15s, color 0.15s", ...(currentLang === "ka" ? activeStyle : inactiveStyle) }}>
        KA
      </Link>
    </div>
  );
}
