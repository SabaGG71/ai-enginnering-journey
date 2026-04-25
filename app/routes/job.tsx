import type { Route } from "./+types/job";
import { JobPage } from "../components/JobPage";

const BASE = "https://ai-enginnering-journey.vercel.app";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Get This AI Engineer Job — Gaming Company Roadmap" },
    { name: "description", content: "Targeted 3-month roadmap to land an AI Engineer role at a gaming company. Gap analysis, sprint plan, and 3 portfolio projects." },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: `${BASE}/job` },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: `${BASE}/job` },
    { tagName: "link", rel: "alternate", hrefLang: "ka", href: `${BASE}/ka/job` },
  ];
}

export default function Job() {
  return <JobPage />;
}
