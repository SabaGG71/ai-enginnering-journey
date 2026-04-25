import { useLocation } from "react-router";
import { type Lang, translations } from "./translations";

export function useLanguage(): Lang {
  const location = useLocation();
  return location.pathname.startsWith("/ka") ? "ka" : "en";
}

export function useT() {
  const lang = useLanguage();
  return { t: translations[lang], lang };
}
