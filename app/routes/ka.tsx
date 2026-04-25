import type { Route } from "./+types/ka";
import { PageContent } from "../components/PageContent";

const BASE = "https://ai-enginnering-journey.vercel.app";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "AI ინჟინერის Roadmap — Frontend-დან AI Engineer-მდე" },
    {
      name: "description",
      content:
        "პირადი AI Engineering roadmap React/Next.js developers-ისთვის. 7 ფაზა, ~12 თვე, ნაბიჯ-ნაბიჯ სახელმძღვანელო.",
    },
    { name: "robots", content: "index, follow" },
    { property: "og:title", content: "AI ინჟინერის Roadmap" },
    {
      property: "og:description",
      content: "Frontend Developer-დან AI Engineer-მდე. 7 ფაზა, ~12 თვე.",
    },
    { property: "og:locale", content: "ka_GE" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${BASE}/ka` },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "AI ინჟინერის Roadmap — Frontend-დან AI Engineer-მდე",
    },
    {
      name: "twitter:description",
      content:
        "პირადი AI Engineering roadmap React/Next.js developers-ისთვის. 7 ფაზა, ~12 თვე.",
    },
    { tagName: "link", rel: "canonical", href: `${BASE}/ka` },
    { tagName: "link", rel: "alternate", hrefLang: "ka", href: `${BASE}/ka` },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: BASE },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: BASE },
  ];
}

export default function Ka() {
  return <PageContent />;
}
