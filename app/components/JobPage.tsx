import { Link, useLocation } from "react-router";

const skills = [
  { name: "Python (scripts, pipelines, APIs)", have: false, weight: "critical" },
  { name: "LLM APIs — OpenAI, Gemini, HuggingFace", have: false, weight: "critical" },
  { name: "RAG Architecture", have: false, weight: "critical" },
  { name: "Prompt Engineering", have: false, weight: "critical" },
  { name: "RESTful API Development", have: true, weight: "critical" },
  { name: "FastAPI / Flask", have: false, weight: "high" },
  { name: "Cloud basics (AWS/GCP/Azure)", have: false, weight: "high" },
  { name: "Data pipelines & automation", have: false, weight: "high" },
  { name: "React / Next.js / TypeScript", have: true, weight: "bonus" },
  { name: "Documentation & collaboration", have: true, weight: "bonus" },
];

const sprintPhases = [
  {
    week: "კვირა 1–3",
    title: "Python Sprint",
    color: "#a78bfa",
    accentColor: "#7c3aed",
    bgColor: "rgba(124, 58, 237, 0.08)",
    items: [
      "Python basics — syntax, lists, dicts, functions, OOP",
      "File I/O, JSON parsing, HTTP requests (requests library)",
      "Virtual environments, pip, project structure",
      "FastAPI — endpoints, Pydantic models, async",
      "გააკეთე: Simple REST API Python-ში",
    ],
    resource: "Real Python + FastAPI docs",
  },
  {
    week: "კვირა 4–6",
    title: "LLM APIs + Prompt Engineering",
    color: "#67e8f9",
    accentColor: "#06b6d4",
    bgColor: "rgba(6, 182, 212, 0.08)",
    items: [
      "OpenAI API — chat completions, function calling, streaming",
      "Gemini API + HuggingFace Inference API",
      "Prompt Engineering — zero-shot, few-shot, Chain-of-Thought",
      "System prompts, temperature, token management",
      "გააკეთე: Data extraction pipeline LLM-ით",
    ],
    resource: "OpenAI Cookbook + DeepLearning.AI short courses",
  },
  {
    week: "კვირა 7–10",
    title: "RAG + Vector DBs",
    color: "#6ee7b7",
    accentColor: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.08)",
    items: [
      "Embeddings — text-embedding-ada-002, sentence-transformers",
      "Vector databases — ChromaDB (local), Pinecone (cloud)",
      "RAG pipeline — chunk → embed → store → retrieve → generate",
      "LangChain basics — chains, retrievers, memory",
      "გააკეთე: Project 1 — RAG სისტემა (იხ. ქვემოთ)",
    ],
    resource: "LangChain docs + DeepLearning.AI RAG course",
  },
  {
    week: "კვირა 11–13",
    title: "Cloud + Pipelines + Deploy",
    color: "#fbbf24",
    accentColor: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.08)",
    items: [
      "AWS S3 basics — upload, read, trigger Lambda",
      "GCP basics — Cloud Run, Vertex AI",
      "Automated data pipelines — scheduled jobs, webhooks",
      "Docker basics — containerize your FastAPI app",
      "გააკეთე: Project 2 + Project 3 (იხ. ქვემოთ)",
    ],
    resource: "AWS free tier + Docker docs",
  },
];

const projects = [
  {
    number: "01",
    title: "Gaming Data Intelligence Pipeline",
    subtitle: "Python + FastAPI + LLM + PostgreSQL",
    color: "#a78bfa",
    accentColor: "#7c3aed",
    bgColor: "rgba(124, 58, 237, 0.08)",
    why: "სწორად ამ კომპანიის core requirement-ს ეხება: data pipelines + LLM + API",
    description:
      "Pipeline რომელიც gaming dataset-ს (Kaggle-ზე Steam/Twitch data) იღებს, LLM-ით ანალიზს აკეთებს და FastAPI-ით expose-ავს.",
    steps: [
      "Kaggle-დან Steam reviews dataset (500K+ reviews) ჩამოტვირთე",
      "Python script: ETL pipeline — read CSV → clean → chunk",
      "OpenAI API: batch sentiment analysis + insight extraction",
      "FastAPI endpoint: POST /analyze → returns structured JSON insights",
      "PostgreSQL: შეინახე results, query by game/date",
      "Scheduler: APScheduler-ით daily auto-run",
      "README.md: architecture diagram + API docs",
    ],
    techStack: ["Python", "FastAPI", "OpenAI API", "PostgreSQL", "APScheduler", "Docker"],
    impressFactor:
      "ხედავენ: Python ✓, LLM API ✓, pipeline ✓, REST API ✓, data processing ✓ — ეს მათი job description-ის 80%-ია",
  },
  {
    number: "02",
    title: "Game Knowledge RAG Assistant",
    subtitle: "RAG + ChromaDB + LangChain + Next.js",
    color: "#67e8f9",
    accentColor: "#06b6d4",
    bgColor: "rgba(6, 182, 212, 0.08)",
    why: "RAG architecture-ს ეძებენ explicitly — ეს showcase project-ია",
    description:
      "Full-stack RAG სისტემა: gaming documentation (patch notes, wikis, changelogs) upload → chat. შენი React skills-ი + AI backend.",
    steps: [
      "FastAPI backend: PDF/TXT upload endpoint",
      "LangChain: document loading → text splitting → embedding",
      "ChromaDB: vector store (local) + Pinecone (cloud deploy)",
      "RAG chain: retrieve top-k chunks → GPT-4 → streamed response",
      "Next.js frontend: drag-drop upload + streaming chat UI (შენი advantage!)",
      "Few-shot prompting: game-specific response formatting",
      "Deploy: FastAPI on Railway, Next.js on Vercel",
    ],
    techStack: ["LangChain", "ChromaDB", "OpenAI", "FastAPI", "Next.js", "Pinecone"],
    impressFactor:
      "Full-stack AI app, deployed, live URL-ით. RAG ✓, prompt engineering ✓, API ✓, frontend ✓ — ეს portfolio-ს hero project-ია",
  },
  {
    number: "03",
    title: "AI Data Quality Monitor",
    subtitle: "Python + LLM-as-judge + Automated Reporting",
    color: "#6ee7b7",
    accentColor: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.08)",
    why: "Job description-ი explicitly ახსენებს 'data quality and governance' — ეს direct hit-ია",
    description:
      "Automated სისტემა რომელიც data pipeline-ის output-ს LLM-ით ამოწმებს ხარისხზე და anomaly-ებს პოულობს.",
    steps: [
      "Python: data validation framework — schema checks, null detection",
      "LLM-as-judge: GPT-4 prompt რომელიც data samples-ს აფასებს",
      "Few-shot examples: 'good data' vs 'bad data' patterns",
      "Automated report generation: JSON → LLM → human-readable summary",
      "Slack/Email webhook: გააგზავნე daily quality report",
      "Dashboard: FastAPI + simple HTML/React UI metrics-ით",
      "GitHub Actions: CI/CD pipeline — push → auto test → deploy",
    ],
    techStack: ["Python", "OpenAI API", "Pydantic", "FastAPI", "GitHub Actions", "Slack API"],
    impressFactor:
      "ყველაზე unique project — data quality ✓, governance ✓, automation ✓, LLM-as-judge ✓. სხვა candidates-ს ეს არ ექნებათ",
  },
];

const checklist = [
  { item: "GitHub-ზე 3 project, ყოველს README + demo GIF/screenshot", critical: true },
  { item: "Live deployed version (Railway/Vercel) — არ ინდომო localhost-ის screenshot", critical: true },
  { item: "OpenAI API key გამოყენება — real calls, real results", critical: true },
  { item: "Python კოდი PEP8 სტანდარტით + type hints", critical: true },
  { item: "Cover letter-ში gaming + data quality-ზე ფოკუსი", critical: true },
  { item: "LinkedIn-ზე AI Engineer skills დამატება", critical: false },
  { item: "HuggingFace profile — ერთი model card ან Space", critical: false },
  { item: "Personal blog post ერთ-ერთ project-ზე (Medium/Dev.to)", critical: false },
];

export function JobPage() {
  const location = useLocation();
  const isKa = location.pathname.startsWith("/ka");
  const backHref = isKa ? "/ka" : "/";
  const prefix = isKa ? "/ka" : "";

  return (
    <div style={{ backgroundColor: "#05050a", minHeight: "100vh" }}>
      {/* Nav */}
      <nav
        className="nav-blur"
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 32px", height: 60 }}
      >
        <Link to={backHref} style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "#64748b", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f1f5f9")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M13 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {isKa ? "Roadmap-ზე დაბრუნება" : "Back to Roadmap"}
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #f59e0b, #f43f5e)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#fff" }}>
            🎯
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#f1f5f9" }}>
            {isKa ? "სამიზნე Job" : "Target Job"}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, overflow: "hidden", fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
          <Link to={`${prefix}/job`} style={{ padding: "5px 12px", textDecoration: "none", background: !isKa ? "rgba(245,158,11,0.25)" : "transparent", color: !isKa ? "#fbbf24" : "#475569" }}>EN</Link>
          <div style={{ width: 1, alignSelf: "stretch", background: "rgba(255,255,255,0.08)" }} />
          <Link to={`/ka/job`} style={{ padding: "5px 12px", textDecoration: "none", background: isKa ? "rgba(245,158,11,0.25)" : "transparent", color: isKa ? "#fbbf24" : "#475569" }}>KA</Link>
        </div>
      </nav>

      <div style={{ paddingTop: 60 }}>
        {/* Hero */}
        <section style={{ position: "relative", padding: "80px 24px 60px", textAlign: "center", overflow: "hidden" }}>
          <div className="orb" style={{ width: 500, height: 500, top: "0%", left: "50%", transform: "translateX(-50%)", background: "rgba(245, 158, 11, 0.1)" }} />
          <div className="relative z-10" style={{ maxWidth: 700, margin: "0 auto", position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 9999, padding: "6px 16px", marginBottom: 24 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f59e0b", display: "inline-block", animation: "glow-pulse 2s ease-in-out infinite" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#fbbf24", letterSpacing: "0.08em", fontWeight: 600 }}>
                GAMING COMPANY · AI ENGINEER · ENTRY-MID
              </span>
            </div>
            <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 20 }}>
              <span style={{ color: "#f1f5f9" }}>{isKa ? "მიღება" : "Get"} </span>
              <span style={{ background: "linear-gradient(135deg, #f59e0b, #f43f5e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {isKa ? "ამ Job-ს" : "This Job"}
              </span>
            </h1>
            <p style={{ fontSize: 18, color: "#64748b", lineHeight: 1.65, marginBottom: 40 }}>
              {isKa
                ? "3–4 თვის targeted სწავლება. 3 portfolio project. 1 job offer."
                : "3–4 months of targeted learning. 3 portfolio projects. 1 job offer."}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
              {[
                { label: isKa ? "დარჩენილი უნარები" : "Skills Gap", value: "6", color: "#f43f5e" },
                { label: isKa ? "სამიზნე დრო" : "Target Time", value: "3–4 mo", color: "#f59e0b" },
                { label: isKa ? "Projects" : "Projects", value: "3", color: "#a78bfa" },
                { label: isKa ? "შენი Advantage" : "Your Edge", value: "React+", color: "#10b981" },
              ].map((s) => (
                <div key={s.label} className="glass" style={{ padding: "12px 20px", borderRadius: 12, textAlign: "center", minWidth: 100 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: "'JetBrains Mono', monospace", lineHeight: 1, marginBottom: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "#475569", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 120px" }}>

          {/* Skills Gap */}
          <section style={{ marginBottom: 80 }}>
            <SectionHeader
              badge={isKa ? "Gap Analysis" : "Gap Analysis"}
              title={isKa ? "შენ vs მათი მოთხოვნა" : "You vs Their Requirements"}
              color="#f59e0b"
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 28 }}>
              {skills.map((skill) => (
                <div key={skill.name} className="glass" style={{ borderRadius: 10, padding: "14px 20px", display: "flex", alignItems: "center", gap: 16, borderColor: skill.have ? "rgba(16,185,129,0.2)" : skill.weight === "critical" ? "rgba(244,63,94,0.2)" : "rgba(255,255,255,0.06)" }}>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, background: skill.have ? "rgba(16,185,129,0.15)" : "rgba(244,63,94,0.1)", border: `1px solid ${skill.have ? "rgba(16,185,129,0.4)" : "rgba(244,63,94,0.3)"}` }}>
                    {skill.have ? "✓" : "✗"}
                  </div>
                  <span style={{ flex: 1, fontSize: 14, color: skill.have ? "#6ee7b7" : "#94a3b8" }}>{skill.name}</span>
                  <span style={{ fontSize: 10, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, padding: "3px 8px", borderRadius: 6, textTransform: "uppercase", letterSpacing: "0.05em",
                    background: skill.weight === "critical" ? "rgba(244,63,94,0.12)" : skill.weight === "high" ? "rgba(245,158,11,0.12)" : "rgba(16,185,129,0.12)",
                    color: skill.weight === "critical" ? "#fca5a5" : skill.weight === "high" ? "#fde68a" : "#6ee7b7",
                  }}>
                    {skill.weight === "bonus" ? (isKa ? "bonus" : "bonus") : skill.weight}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Sprint Roadmap */}
          <section style={{ marginBottom: 80 }}>
            <SectionHeader
              badge={isKa ? "Sprint Plan" : "Sprint Plan"}
              title={isKa ? "3-თვიანი Sprint" : "3-Month Sprint"}
              color="#a78bfa"
            />
            <p style={{ color: "#64748b", fontSize: 15, marginTop: 12, marginBottom: 32 }}>
              {isKa
                ? "სრული 12-თვიანი roadmap არ გჭირდება ამ job-ისთვის. ეს არის focused sprint."
                : "You don't need the full 12-month roadmap for this job. This is the focused sprint."}
            </p>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 23, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom, #7c3aed, #f59e0b)", opacity: 0.3 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                {sprintPhases.map((phase, i) => (
                  <div key={i} style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", flexShrink: 0, background: phase.bgColor, border: `2px solid ${phase.accentColor}`, color: phase.color, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, fontFamily: "'JetBrains Mono', monospace", zIndex: 1 }}>
                      {i + 1}
                    </div>
                    <div className="glass glass-hover" style={{ flex: 1, borderRadius: 14, padding: "22px 26px" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                        <div>
                          <div style={{ fontSize: 11, color: phase.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, marginBottom: 4 }}>{phase.week}</div>
                          <h3 style={{ fontSize: 20, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.01em" }}>{phase.title}</h3>
                        </div>
                        <span style={{ fontSize: 12, color: "#475569", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 6, padding: "4px 10px", fontFamily: "'JetBrains Mono', monospace" }}>
                          📖 {phase.resource}
                        </span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        {phase.items.map((item, j) => (
                          <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 13, color: item.startsWith("გააკეთე") || item.startsWith("Build") ? "#fbbf24" : "#94a3b8", fontWeight: item.startsWith("გააკეთე") || item.startsWith("Build") ? 600 : 400 }}>
                            <span style={{ color: item.startsWith("გააკეთე") || item.startsWith("Build") ? "#f59e0b" : phase.color, marginTop: 3, flexShrink: 0 }}>
                              {item.startsWith("გააკეთე") || item.startsWith("Build") ? "🎯" : "▸"}
                            </span>
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Projects */}
          <section style={{ marginBottom: 80 }}>
            <SectionHeader
              badge={isKa ? "Portfolio" : "Portfolio"}
              title={isKa ? "3 სერიოზული Project" : "3 Serious Projects"}
              color="#10b981"
            />
            <p style={{ color: "#64748b", fontSize: 15, marginTop: 12, marginBottom: 32 }}>
              {isKa
                ? "ეს არ არის tutorial project-ები. ეს არის production-ready სისტემები, deployed, live URL-ებით."
                : "These aren't tutorial projects. These are production-ready systems, deployed, with live URLs."}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {projects.map((p) => (
                <div key={p.number} className="glass glass-hover" style={{ borderRadius: 18, padding: "32px", borderColor: `rgba(${hexToRgb(p.accentColor)}, 0.2)` }}>
                  {/* Header */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 20 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 14, background: p.bgColor, border: `2px solid ${p.accentColor}40`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 700, color: p.color, flexShrink: 0 }}>
                      {p.number}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.01em", marginBottom: 4 }}>{p.title}</h3>
                      <span style={{ fontSize: 12, color: p.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 500 }}>{p.subtitle}</span>
                    </div>
                  </div>

                  {/* Why */}
                  <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 10, padding: "12px 16px", marginBottom: 20, display: "flex", gap: 10 }}>
                    <span>💡</span>
                    <p style={{ fontSize: 13, color: "#fde68a", margin: 0, lineHeight: 1.5 }}>
                      <strong style={{ color: "#fbbf24" }}>{isKa ? "რატომ ეს:" : "Why this:"}</strong> {p.why}
                    </p>
                  </div>

                  <p style={{ fontSize: 15, color: "#94a3b8", lineHeight: 1.65, marginBottom: 24 }}>{p.description}</p>

                  {/* Steps */}
                  <div style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: 11, color: "#475569", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'JetBrains Mono', monospace" }}>
                      {isKa ? "Build Steps" : "Build Steps"}
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {p.steps.map((step, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 13, color: "#94a3b8" }}>
                          <span style={{ color: p.color, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, marginTop: 3, flexShrink: 0, minWidth: 20 }}>{i + 1}.</span>
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                    {p.techStack.map((tech) => (
                      <span key={tech} className="code-tag">{tech}</span>
                    ))}
                  </div>

                  {/* Impress factor */}
                  <div style={{ background: p.bgColor, border: `1px solid ${p.accentColor}30`, borderRadius: 10, padding: "12px 16px", display: "flex", gap: 10 }}>
                    <span>🚀</span>
                    <p style={{ fontSize: 13, color: p.color, margin: 0, lineHeight: 1.5 }}>
                      <strong>{isKa ? "Hiring Manager ხედავს:" : "Hiring Manager sees:"}</strong> {p.impressFactor}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Checklist */}
          <section>
            <SectionHeader
              badge={isKa ? "Before You Apply" : "Before You Apply"}
              title={isKa ? "Application Checklist" : "Application Checklist"}
              color="#f43f5e"
            />
            <p style={{ color: "#64748b", fontSize: 15, marginTop: 12, marginBottom: 28 }}>
              {isKa ? "ეს ყველაფერი გქონდეს სანამ CV გაუგზავნი:" : "Have all of this before sending your CV:"}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {checklist.map((c, i) => (
                <div key={i} className="glass" style={{ borderRadius: 10, padding: "14px 20px", display: "flex", alignItems: "flex-start", gap: 14, borderColor: c.critical ? "rgba(244,63,94,0.15)" : "rgba(255,255,255,0.06)" }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${c.critical ? "#f43f5e" : "#475569"}`, flexShrink: 0, marginTop: 1 }} />
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: 14, color: "#94a3b8" }}>{c.item}</span>
                    {c.critical && (
                      <span style={{ marginLeft: 10, fontSize: 10, color: "#fca5a5", background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.2)", borderRadius: 4, padding: "2px 6px", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        must
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Final message */}
            <div style={{ marginTop: 48, background: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(244,63,94,0.06))", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 18, padding: "40px 36px", textAlign: "center", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(245,158,11,0.08)", filter: "blur(40px)" }} />
              <h3 style={{ fontSize: 28, fontWeight: 700, color: "#f1f5f9", marginBottom: 12, letterSpacing: "-0.02em" }}>
                {isKa ? "შენ შეგიძლია ამის მიღება" : "You Can Get This Job"}
              </h3>
              <p style={{ color: "#64748b", fontSize: 16, maxWidth: 480, margin: "0 auto 28px", lineHeight: 1.65 }}>
                {isKa
                  ? "\"Non-traditional career journeys\" explicitly ეძებენ. React/Next.js skills-ი unique advantage-ია. 3 deployed project + clean Python code = interview."
                  : "They explicitly look for \"non-traditional career journeys\". React/Next.js skills are a unique advantage. 3 deployed projects + clean Python code = interview."}
              </p>
              <Link to={backHref} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 10, background: "linear-gradient(135deg, #f59e0b, #f43f5e)", color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
                {isKa ? "Roadmap-ზე დაბრუნება" : "Back to Roadmap"}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ badge, title, color }: { badge: string; title: string; color: string }) {
  return (
    <div>
      <span className="badge" style={{ background: `${color}15`, border: `1px solid ${color}40`, color, marginBottom: 12, display: "inline-flex" }}>
        {badge}
      </span>
      <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
        {title}
      </h2>
    </div>
  );
}

function hexToRgb(hex: string): string {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!r) return "124, 58, 237";
  return `${parseInt(r[1], 16)}, ${parseInt(r[2], 16)}, ${parseInt(r[3], 16)}`;
}
