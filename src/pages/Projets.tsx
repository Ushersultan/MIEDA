import { Building, Radio, BookOpen, HeartHandshake, ArrowRight, MapPin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLang } from "@/contexts/LanguageContext";
import ZoomableImage from "@/components/ZoomableImage";

const projets = [
  { icon: Building, title: "Construction des temples", desc: "Acquérir, aménager et bâtir des lieux de culte pour accueillir les communautés MIEDA.", statut: "En cours" },
  { icon: Radio, title: "Média & Diffusion", desc: "Étendre la portée de l'Évangile par la radio, la télévision et le numérique.", statut: "En développement" },
  { icon: BookOpen, title: "Centre de Formation", desc: "Créer un centre pour former et équiper les serviteurs de Dieu.", statut: "À venir" },
  { icon: HeartHandshake, title: "Action Humanitaire", desc: "Venir en aide aux plus démunis à travers des projets sociaux concrets.", statut: "Permanent" },
];

const statutColor: Record<string, string> = {
  "En cours": "bg-primary/10 text-primary",
  "En développement": "bg-accent/10 text-accent",
  "À venir": "bg-secondary/30 text-secondary-foreground",
  "Permanent": "bg-muted text-muted-foreground",
};

const Projets = () => {
  const { lang } = useLang();
  const en = lang === "en";
  const galleries = [
    {
      title: en ? "Property to acquire" : "Lieu à acquérir",
      description: en ? "Current exterior and interior of the property under consideration in Étréchy, France." : "Vues actuelles de l’extérieur et de l’intérieur du local envisagé à Étréchy, en France.",
      images: [
        { src: "/images/projets/france/lieu-exterieur.webp", caption: en ? "Current exterior — property to acquire" : "Extérieur actuel — lieu à acquérir" },
        { src: "/images/projets/france/lieu-interieur.webp", caption: en ? "Current interior — space to renovate" : "Intérieur actuel — espace à réhabiliter" },
      ],
    },
    {
      title: en ? "Renovation project" : "Projet d’aménagement",
      description: en ? "Illustrative proposals for the future worship space. These AI-assisted visuals show a concept, not completed work or approved plans." : "Propositions illustratives du futur lieu de culte. Ces visuels réalisés avec l’aide de l’IA présentent une intention d’aménagement, et non des travaux réalisés ou des plans validés.",
      images: [
        { src: "/images/projets/france/projet-exterieur.webp", caption: en ? "Proposed exterior — illustrative concept" : "Façade envisagée — visuel de projection" },
        { src: "/images/projets/france/projet-interieur.png", caption: en ? "Proposed worship hall — illustrative concept" : "Salle de culte envisagée — visuel de projection" },
      ],
    },
  ];
  return (
    <div className="pt-20">
      {/* Bandeau */}
      <div className="text-white py-16 md:py-20" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Projets</h1>
          <p className="text-lg text-white/85 max-w-2xl mx-auto">
            Ensemble, bâtissons l'avenir de la Mission et impactons des vies pour Christ.
          </p>
        </div>
      </div>

      {/* Liste des projets */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-6">
            {projets.map((p, index) => (
              <div key={p.title} className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <p.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statutColor[p.statut]}`}>
                    {p.statut}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground text-xl mb-2">{index === 0 && en ? "Construction of temples" : p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
                {index === 0 && <Button asChild variant="outline" className="mt-5"><a href="#projet-france">{en ? "Discover the France project" : "Découvrir le projet en France"}</a></Button>}
              </div>
            ))}
          </div>

          <section id="projet-france" aria-labelledby="projet-france-title" className="mt-14 scroll-mt-28 overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <div className="border-b border-border bg-primary/5 p-6 md:p-10">
              <p className="mb-3 flex items-center gap-2 font-semibold text-primary"><MapPin className="h-5 w-5" aria-hidden="true" />Étréchy · France</p>
              <h2 id="projet-france-title" className="text-2xl font-bold text-foreground md:text-3xl">{en ? "A place to gather, a future to build" : "Un lieu pour se rassembler, un avenir à bâtir"}</h2>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">{en ? "Support MIEDA’s project to acquire and renovate a worship space in France, dedicated to prayer, teaching and community life." : "Accompagnons le projet d’acquisition et de réhabilitation d’un lieu de culte MIEDA en France, dédié à la prière, à l’enseignement et à la vie de la communauté."}</p>
              <span className="mt-4 inline-block rounded-full border border-primary/20 bg-background px-4 py-2 text-sm font-medium text-primary">{en ? "Acquisition project — property not yet acquired" : "Projet d’acquisition — lieu non encore acquis"}</span>
            </div>
            <div className="space-y-10 p-6 md:p-10">
              {galleries.map(gallery => <div key={gallery.title}>
                <h3 className="text-xl font-semibold text-foreground">{gallery.title}</h3>
                <p className="mt-2 mb-5 max-w-3xl text-base leading-relaxed text-muted-foreground">{gallery.description}</p>
                <div className="grid gap-6 md:grid-cols-2">
                  {gallery.images.map(image => <figure key={image.src} className="overflow-hidden rounded-2xl border border-border bg-muted/20">
                    <ZoomableImage src={image.src} alt={image.caption + " — MIEDA, Étréchy, France"} buttonClassName="w-full rounded-none" className="aspect-[4/3] w-full bg-muted/30 object-contain" />
                    <figcaption className="p-4 text-sm font-medium text-foreground">{image.caption}</figcaption>
                  </figure>)}
                </div>
              </div>)}
              <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary/5 p-6 md:flex-row md:items-center">
                <div><h3 className="text-xl font-semibold text-foreground">{en ? "Help bring this project to life" : "Participez à la réalisation de ce projet"}</h3><p className="mt-2 text-base text-muted-foreground">{en ? "You can specify “France temple project” in your donation designation." : "Vous pouvez préciser « Projet temple France » dans l’affectation de votre don."}</p></div>
                <Button asChild size="lg" className="w-full shrink-0 md:w-auto"><Link to="/contact#offrandes"><Heart className="mr-2 h-5 w-5" aria-hidden="true" />{en ? "Donate for the France project" : "Faire un don pour le projet France"}</Link></Button>
              </div>
            </div>
          </section>

          {/* Appel à soutien */}
          <div className="mt-12 rounded-2xl p-8 md:p-10 text-center text-white" style={{ background: "var(--hero-gradient)" }}>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Soutenez nos projets</h2>
            <p className="text-white/85 max-w-xl mx-auto mb-6">
              Votre contribution permet de faire avancer l'œuvre de Dieu et de
              concrétiser ces projets au service de la communauté.
            </p>
            <Link to="/contact#offrandes">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                Faire un don / Contribuer
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projets;
