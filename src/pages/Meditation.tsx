import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import ProphetMessages from "@/components/ProphetMessages";
import { useLang } from "@/contexts/LanguageContext";

export default function Meditation() {
  const { lang } = useLang();
  const fr = lang === "fr";
  return (
    <div lang={lang} className="min-h-screen bg-background pt-20">
      <div className="bg-gradient-to-br from-[#103e35] to-[#142c43] text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-5 py-10 md:py-14">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-[#f6dd9b]">
              MIEDA · {fr ? "Culte en ligne" : "Online worship"}
            </p>
            <h1 className="home-editorial-title text-5xl md:text-6xl">{fr ? "Méditation" : "Meditation"}</h1>
          </div>
          <Link to="/parole-de-vie" className="inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-3 text-sm hover:bg-white/10">
            <BookOpen size={18} /> {fr ? "La Parole de Vie" : "The Word of Life"} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-5 py-10"><ProphetMessages /></div>
    </div>
  );
}
