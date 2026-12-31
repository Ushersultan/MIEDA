import { flushSync } from "react-dom";
import { useEffect, useState } from "react";
import { ArrowDown, CalendarDays, Star } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { programme, forMonth, type Activite } from "@/data/evenements2027";

const months = Array.from({ length: 12 }, (_, i) => "2027-" + String(i + 1).padStart(2, "0"));
const todayKey = () => {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
};

export default function Evenements() {
  const { lang } = useLang();
  const en = lang === "en";
  const [month, setMonth] = useState("");
  const [common, setCommon] = useState(false);
  const [today, setToday] = useState(todayKey);
  useEffect(() => {
    const timer = setInterval(() => setToday(todayKey()), 60000);
    return () => clearInterval(timer);
  }, []);
  const visible = forMonth(month, common);
  const next = programme.find(e => e.fin >= today);
  const monthName = new Intl.DateTimeFormat(lang, { month: "long", timeZone: "UTC" });
  const date = new Intl.DateTimeFormat(en ? "en-US" : "fr-FR", {
    weekday: "short", day: "numeric", month: "short", timeZone: "UTC",
  });
  const dates = (e: Activite) => <>
    <time dateTime={e.debut}>{date.format(new Date(e.debut))}</time>
    {e.fin !== e.debut && <> – <time dateTime={e.fin}>{date.format(new Date(e.fin))}</time></>}
  </>;
  const reset = () => { setMonth(""); setCommon(false); };

  return <div lang={lang} className="bg-[#f8f6f0] pt-20 text-[#142c43]">
    <section className="bg-gradient-to-br from-[#103e35] to-[#142c43] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:py-16">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[#f6dd9b]">
            <CalendarDays size={18} /> MIEDA · {en ? "30th anniversary" : "30ᵉ anniversaire"}
          </p>
          <h1 className="home-editorial-title my-5 text-4xl sm:text-6xl">
            {en ? "Spiritual calendar" : "Programme spirituel"} <span className="text-[#f6dd9b]">2027</span>
          </h1>
          <p>{programme.length} {en ? "events, including" : "activités, dont"} {programme.filter(e => e.commune).length} {en ? "for all churches" : "communes à toutes les églises"}</p>
        </div>
        {next && <a href={"#activite-" + next.id} onClick={() => flushSync(reset)} className="block rounded-2xl border border-white/25 bg-white/10 p-6 hover:bg-white/15">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#f6dd9b]">
            {next.debut <= today ? (en ? "In progress" : "En cours") : (en ? "Coming up" : "Prochain rendez-vous")} <ArrowDown size={18}/>
          </div>
          <div className="my-3 text-lg font-semibold">{dates(next)}</div>
          <p className="leading-relaxed">{next[lang]}</p>
        </a>}
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="home-editorial-title text-3xl">{en ? "Calendar" : "Calendrier"} <span aria-live="polite" className="text-xl text-[#35756c]">({visible.length})</span></h2>
        <div className="flex flex-wrap items-center gap-4">
          <select aria-label={en ? "Month" : "Mois"} className="rounded-xl border bg-white px-4 py-3 capitalize" value={month} onChange={ev => setMonth(ev.target.value)}>
            <option value="">{en ? "All months" : "Tous les mois"}</option>
            {months.map(m => <option key={m} value={m}>{monthName.format(new Date(m+"-01"))}</option>)}
          </select>
          <label className="flex cursor-pointer items-center gap-2 py-2 text-sm font-medium">
            <input type="checkbox" checked={common} onChange={ev => setCommon(ev.target.checked)} className="h-5 w-5 accent-[#103e35]" />
            {en ? "All-church events only" : "Activités communes uniquement"}
          </label>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-600">
        {en ? "All MIEDA churches observe the starred dates. Local churches schedule baby dedications, fasting, prayer and teaching according to their needs." : "Toutes les églises MIEDA respectent les dates marquées d’une étoile. Les présentations des bébés, jeûnes, prières et enseignements s’organisent selon les réalités de chaque église locale."}
      </p>
      {(month ? [month] : months).map(m => {
        const rows = visible.filter(e => month || e.debut.startsWith(m));
        if (!rows.length) return null;
        return <div key={m} className="mt-9">
          <h3 className="mb-3 text-xl font-semibold capitalize text-[#155748]">{monthName.format(new Date(m+"-01"))}</h3>
          <ol className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {rows.map(e => <li key={e.id} id={"activite-"+e.id} className="grid scroll-mt-28 items-start gap-2 p-5 target:bg-amber-50 md:grid-cols-[13rem_1fr_auto] md:gap-5">
              <div className="text-sm font-semibold text-[#155748]">{dates(e)}</div>
              <p className="font-medium leading-6">{e[lang]}</p>
              {e.commune && <span className="inline-flex w-fit items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                <Star size={12} fill="currentColor" /> {en ? "All churches" : "Commune"}
              </span>}
            </li>)}
          </ol>
        </div>;
      })}
      {!visible.length && <p className="my-8">{en ? "No matching events." : "Aucune activité pour cette sélection."} <button onClick={reset} className="underline">{en ? "Show all" : "Tout afficher"}</button></p>}
      <p className="mt-10 text-center text-sm text-slate-600">{en ? "Approved by Rev. Dr. Prophet DJEHA Kouadio" : "Programme approuvé par le Rév. Dr Prophète DJEHA Kouadio"} · MIEDA</p>
    </section>
  </div>;
}
