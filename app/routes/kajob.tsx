import type { Route } from "./+types/kajob";
import { JobPage } from "../components/JobPage";

const BASE = "https://ai-enginnering-journey.vercel.app";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI ინჟინერის Job-ის მიღება — Gaming კომპანია" },
    {
      name: "description",
      content:
        "3-თვიანი targeted roadmap Gaming კომპანიის AI Engineer პოზიციისთვის. Gap analysis, sprint plan, 3 portfolio project.",
    },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: `${BASE}/ka/job` },
    {
      tagName: "link",
      rel: "alternate",
      hrefLang: "ka",
      href: `${BASE}/ka/job`,
    },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: `${BASE}/job` },
  ];
}

export default function KaJob() {
  return <JobPage />;
}
