import type { Route } from "./+types/home";
import { PageContent } from "../components/PageContent";

const BASE = "https://ai-enginnering-journey.vercel.app";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI Engineer Roadmap — From Frontend Dev to AI Engineer" },
    {
      name: "description",
      content:
        "Personal AI Engineering roadmap for React/Next.js developers. 7 phases, ~12 months, step-by-step guide.",
    },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: "AI Engineer Roadmap" },
    {
      property: "og:description",
      content: "From Frontend Developer to AI Engineer. 7 phases, ~12 months.",
    },
    { property: "og:locale", content: "en_US" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: BASE },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "AI Engineer Roadmap — From Frontend Dev to AI Engineer",
    },
    {
      name: "twitter:description",
      content:
        "Personal AI Engineering roadmap for React/Next.js developers. 7 phases, ~12 months.",
    },
    { tagName: "link", rel: "canonical", href: BASE },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: BASE },
    { tagName: "link", rel: "alternate", hrefLang: "ka", href: `${BASE}/ka` },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: BASE },
  ];
}

export default function Home() {
  return <PageContent />;
}
