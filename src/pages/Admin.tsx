import AdminServiteurs from "@/components/AdminServiteurs";
import AdminChurchMedia from "@/components/AdminChurchMedia";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, Loader2, ShieldAlert, Home, Users, Church, KeyRound, Copy, Check,
  Send, Search, X, MapPin, Calendar, Clock, RefreshCw, TrendingUp, Mail,
  UserPlus, UserMinus, Sparkles, Filter, Download, Cake, Send as SendIcon, Loader2 as Spin,
  BookOpen, ChevronDown, ChevronRight, Phone,
} from "lucide-react";
import { eglises } from "@/data/eglises";
import AdminMessageProphetique from "@/components/AdminMessageProphetique";
import { nomEglise } from "@/lib/serviteurs";
import { apiUrl } from "@/lib/api";
import ZoomableImage from "@/components/ZoomableImage";

type Tab = "videos" | "registre" | "membres" | "fideles" | "anniversaires" | "message" | "stats";

interface Profil {
  id: string;
  full_name: string;
  role: string;
  eglise_id: string | null;
  phone: string;
  ville: string;
  pays?: string;
  photo_url: string | null;
  created_at?: string;
  date_naissance?: string | null;
}


const Admin = () => {
  const { user, loading: authLoading, profil } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [tab, setTab] = useState<Tab>("registre");
  const [profils, setProfils] = useState<Profil[]>([]);
  const [chargement, setChargement] = useState(true);
  const [recherche, setRecherche] = useState("");
  const [envoiVoeux, setEnvoiVoeux] = useState(false);


  const isAdmin = profil?.role === "admin";

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  const charger = useCallback(async () => {
    if (!isAdmin) { setChargement(false); return; }
    setChargement(true);
    const p = await supabase.from("profiles").select("id, full_name, role, eglise_id, phone, ville, pays, photo_url, created_at, date_naissance")
      .order("created_at", { ascending: false });
    if (p.error) toast({ title: "Chargement impossible", description: p.error.message, variant: "destructive" });
    if (p.data) setProfils(p.data as Profil[]);
    setChargement(false);
  }, [isAdmin]);

  useEffect(() => { charger(); }, [charger]);

  // Rafraîchit automatiquement au retour sur l'onglet (nouveaux inscrits visibles sans F5)
  useEffect(() => {
    const onFocus = () => { if (document.visibilityState === "visible") charger(); };
    document.addEventListener("visibilitychange", onFocus);
    window.addEventListener("focus", onFocus);
    return () => {
      document.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("focus", onFocus);
    };
  }, [charger]);

  const retrograder = async (uid: string) => {
    if (!confirm("Retirer le rôle pasteur à ce compte ?")) return;
    const { data, error } = await supabase.rpc("admin_retrograder", { p_user_id: uid });
    if (error || data !== "ok") toast({ title: "Erreur", description: error?.message ?? "Opération refusée.", variant: "destructive" });
    else { toast({ title: "Rétrogradé ✓" }); charger(); }
  };

  const profilsFiltres = useMemo(() => {
    if (!recherche.trim()) return profils;
    const q = recherche.trim().toLowerCase();
    return profils.filter((p) =>
      (p.full_name || "").toLowerCase().includes(q) ||
      (p.ville || "").toLowerCase().includes(q) ||
      (p.role || "").toLowerCase().includes(q) ||
      (nomEglise(p.eglise_id) || "").toLowerCase().includes(q)
    );
  }, [profils, recherche]);

  const stats = useMemo(() => ({
    membres: profils.filter(p => p.role === "membre").length,
    pasteurs: profils.filter(p => p.role === "pasteur").length,
    admins: profils.filter(p => p.role === "admin").length,
    nouveaux: profils.filter(p => p.created_at && new Date(p.created_at).getTime() > Date.now() - 7 * 86400000),
  }), [profils]);

  // ── Fidèles regroupés par église (pasteurs + membres) ──
  const [egliseOuverte, setEgliseOuverte] = useState<string | null>(null);
  const [rechercheEglise, setRechercheEglise] = useState("");

  const changerRole = async (cibleId: string, nouveauRole: string, nom: string) => {
    const libelle: Record<string, string> = {
      membre: "Membre", pasteur: "Pasteur", prophete: "Prophète", admin: "Administrateur",
    };
    if (!window.confirm(`Confirmer : donner le rôle « ${libelle[nouveauRole]} » à ${nom} ?`)) return;
    try {
      const { error } = await supabase.rpc("changer_role", {
        cible_id: cibleId, nouveau_role: nouveauRole,
      });
      if (error) throw error;
      setProfils((prev) => prev.map((p) => (p.id === cibleId ? { ...p, role: nouveauRole } : p)));
      toast({ title: "Rôle mis à jour ✓", description: `${nom} est maintenant ${libelle[nouveauRole]}.` });
    } catch (err: any) {
      toast({
        title: "Erreur",
        description: err.message || "Impossible de changer le rôle.",
        variant: "destructive",
      });
    }
  };

  const parEglise = useMemo(() => {
    const map = new Map<string, { pasteurs: Profil[]; membres: Profil[] }>();
    for (const p of profils) {
      if (!p.eglise_id) continue;
      if (!map.has(p.eglise_id)) map.set(p.eglise_id, { pasteurs: [], membres: [] });
      const g = map.get(p.eglise_id)!;
      if (p.role === "membre") g.membres.push(p);
      else g.pasteurs.push(p);
    }
    return map;
  }, [profils]);

  const eglisesAvecComptes = useMemo(() => {
    const q = rechercheEglise.trim().toLowerCase();
    return eglises
      .map((e) => ({ eglise: e, groupe: parEglise.get(e.id) }))
      .filter(({ eglise, groupe }) => {
        if (!groupe || (groupe.pasteurs.length === 0 && groupe.membres.length === 0)) return false;
        if (!q) return true;
        return (eglise.nom + " " + eglise.ville + " " + eglise.pays + " " + (eglise.region ?? ""))
          .toLowerCase().includes(q);
      })
      .sort((a, b) =>
        (b.groupe!.pasteurs.length + b.groupe!.membres.length) -
        (a.groupe!.pasteurs.length + a.groupe!.membres.length));
  }, [parEglise, rechercheEglise]);

  const totalFideles = useMemo(
    () => profils.filter((p) => p.role === "membre" && p.eglise_id).length,
    [profils]
  );

  // ── Anniversaires (tous les comptes, toutes les églises) ──
  const anniversaires = useMemo(() => {
    const now = new Date();
    const jourAn = (d: Date) => d.getMonth() * 31 + d.getDate();
    const aujourdhui = jourAn(now);

    const avecDate = profils
      .filter((p) => p.date_naissance)
      .map((p) => {
        const d = new Date(p.date_naissance + "T12:00:00");
        const age = Math.floor((now.getTime() - d.getTime()) / 31557600000);
        // Prochain anniversaire (cette année ou l'an prochain)
        const prochain = new Date(now.getFullYear(), d.getMonth(), d.getDate(), 12);
        if (prochain.getTime() < new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime())
          prochain.setFullYear(now.getFullYear() + 1);
        const joursRestants = Math.round(
          (prochain.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12).getTime()) / 86400000
        );
        return { profil: p, date: d, age, joursRestants, cleTri: jourAn(d) };
      });

    return {
      aujourdhui: avecDate.filter((x) => x.joursRestants === 0),
      semaine: avecDate.filter((x) => x.joursRestants > 0 && x.joursRestants <= 7)
        .sort((a, b) => a.joursRestants - b.joursRestants),
      mois: avecDate.filter((x) => x.date.getMonth() === now.getMonth())
        .sort((a, b) => a.date.getDate() - b.date.getDate()),
      total: avecDate.length,
      sansDate: profils.length - avecDate.length,
    };
  }, [profils]);

  const messageAnniversaire = (nom: string) => {
    const prenom = (nom || "").trim().split(/\s+/)[0] || "cher frère/sœur";
    return `Joyeux anniversaire ${prenom} ! 🎂\n\n` +
      `Toute la famille MIEDA célèbre avec vous ce jour que le Seigneur a fait. ` +
      `Nous rendons grâce à Dieu pour votre vie.\n\n` +
      `« L'Éternel te bénisse et te garde ! L'Éternel fasse luire sa face sur toi ` +
      `et t'accorde sa grâce ! » — Nombres 6:24-25\n\n` +
      `Que cette nouvelle année soit remplie de paix, de santé et de Sa présence. 🙏`;
  };

  const envoyerVoeux = async () => {
    setEnvoiVoeux(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const rep = await fetch(apiUrl("/api/anniversaires"), {
        method: "POST",
        headers: { Authorization: "Bearer " + (session?.access_token ?? "") },
      });
      const json = await rep.json();
      if (!rep.ok) throw new Error(json.error ?? "Erreur");
      toast({
        title: json.envoyes > 0 ? json.envoyes + " vœu(x) envoyé(s) ✓" : "Rien à envoyer",
        description: json.message ?? (json.deja_envoyes > 0
          ? json.deja_envoyes + " déjà envoyé(s) aujourd'hui"
          : undefined),
      });
    } catch (e: any) {
      toast({ title: "Erreur", description: e.message, variant: "destructive" });
    }
    setEnvoiVoeux(false);
  };

  if (authLoading || chargement) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Accès réservé</h1>
          <p className="text-muted-foreground mb-6">
            Cette page est réservée aux administrateurs MIEDA.
          </p>
          <Link to="/"><Button variant="outline"><Home className="w-4 h-4 mr-2" /> Accueil</Button></Link>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: any; count?: number }[] = [
    { id: "registre", label: "Serviteurs · Activation", icon: ShieldAlert },
    { id: "membres", label: "Utilisateurs", icon: Users, count: profils.length },
    { id: "fideles", label: "Fidèles par église", icon: Church, count: totalFideles },
    { id: "anniversaires", label: "Anniversaires", icon: Cake, count: anniversaires.aujourdhui.length },
    { id: "message", label: "Message du Prophète", icon: BookOpen },
    { id: "videos", label: "Vidéos & Direct", icon: BookOpen },
    { id: "stats", label: "Statistiques", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-[var(--section-bg)]">
      {/* En-tête */}
      <div className="text-white pt-8 pb-16" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 max-w-6xl">
          <Link to="/profil" className="flex items-center gap-2 text-white/90 hover:text-white mb-6 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Mon espace
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">Administration MIEDA</h1>
              <p className="text-white/85 text-sm mt-1">
                {stats.pasteurs} comptes pasteurs · {profils.length} comptes
              </p>
            </div>
            <button onClick={charger}
              className="ml-auto w-10 h-10 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              aria-label="Actualiser">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-8 pb-16">
        <div className="bg-card rounded-2xl shadow-xl overflow-hidden">
          {/* Onglets */}
          <div className="flex border-b border-border overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}>
                <t.icon className="w-4 h-4" />
                {t.label}
                {t.count !== undefined && t.count > 0 && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${tab === t.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            {tab === "registre" && <AdminServiteurs comptes={profils} onActivated={charger} />}

            {/* ═══════ UTILISATEURS ═══════ */}
            {tab === "membres" && (
              <div>
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="text" value={recherche} onChange={(e) => setRecherche(e.target.value)}
                    placeholder="Rechercher par nom, ville, rôle, église..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                {stats.nouveaux.length > 0 && (
                  <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/5 p-4">
                    <p className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
                      <UserPlus className="w-4 h-4 text-green-600" />
                      {stats.nouveaux.length} nouvelle{stats.nouveaux.length > 1 ? "s" : ""} inscription{stats.nouveaux.length > 1 ? "s" : ""} cette semaine
                    </p>
                    <div className="space-y-1.5">
                      {stats.nouveaux.slice(0, 6).map((p) => (
                        <div key={p.id} className="flex items-center gap-2 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-600 flex-shrink-0" />
                          <span className="text-foreground truncate">{p.full_name || "(sans nom)"}</span>
                          <span className="text-xs text-muted-foreground truncate">
                            {p.eglise_id ? nomEglise(p.eglise_id) : "église non renseignée"}
                          </span>
                          <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">
                            {new Date(p.created_at!).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-muted/30 border border-border text-center">
                    <p className="text-2xl font-bold text-foreground">{stats.membres}</p>
                    <p className="text-xs text-muted-foreground">Membres</p>
                  </div>
                  <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-center">
                    <p className="text-2xl font-bold text-primary">{stats.pasteurs}</p>
                    <p className="text-xs text-muted-foreground">Pasteurs</p>
                  </div>
                  <div className="p-3 rounded-lg bg-accent/5 border border-accent/20 text-center">
                    <p className="text-2xl font-bold text-accent">{stats.admins}</p>
                    <p className="text-xs text-muted-foreground">Admins</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{profilsFiltres.length} compte{profilsFiltres.length > 1 ? "s" : ""}</p>
                <div className="space-y-2">
                  {profilsFiltres.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card">
                      {p.photo_url ? (
                        <ZoomableImage src={p.photo_url} alt={p.full_name || "Membre"}
                          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                          buttonClassName="rounded-full flex-shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center flex-shrink-0">
                          {(p.full_name || "?").slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{p.full_name || "(sans nom)"}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            p.role === "admin" ? "bg-accent/20 text-accent"
                            : p.role === "pasteur" ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground"
                          }`}>{p.role.toUpperCase()}</span>
                          {p.eglise_id && <span className="flex items-center gap-1"><Church className="w-3 h-3" />{nomEglise(p.eglise_id)}</span>}
                          {p.ville && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{p.ville}</span>}
                        </p>
                      </div>
                      {p.role === "membre" && <Button size="sm" variant="outline" onClick={() => setTab("registre")}>Activer via le registre</Button>}
                      {p.role === "pasteur" && (
                        <button onClick={() => retrograder(p.id)}
                          className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                          aria-label="Rétrograder">
                          <UserMinus className="w-3 h-3 inline" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ═══════ ANNIVERSAIRES ═══════ */}
            {tab === "anniversaires" && (
              <div className="space-y-6">
                {/* Envoi automatique */}
                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <SendIcon className="w-4 h-4 text-primary" /> Vœux automatiques
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 max-w-lg">
                        Chaque matin, un email de vœux MIEDA part automatiquement vers
                        les membres qui fêtent leur anniversaire ce jour-là.
                        Vous pouvez aussi déclencher l'envoi manuellement.
                      </p>
                    </div>
                    <Button onClick={envoyerVoeux} disabled={envoiVoeux} size="sm">
                      {envoiVoeux
                        ? <Spin className="w-4 h-4 animate-spin" />
                        : <><SendIcon className="w-4 h-4 mr-1.5" /> Envoyer maintenant</>}
                    </Button>
                  </div>
                </div>

                {/* Aujourd'hui */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Cake className="w-3.5 h-3.5" /> Aujourd'hui
                  </p>
                  {anniversaires.aujourdhui.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">
                      Aucun anniversaire aujourd'hui.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {anniversaires.aujourdhui.map(({ profil: p, age }) => (
                        <LigneAnniversaire key={p.id} p={p} age={age} libelle="aujourd'hui"
                          messageAnniversaire={messageAnniversaire} accent />
                      ))}
                    </div>
                  )}
                </div>

                {/* Cette semaine */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Dans les 7 prochains jours
                  </p>
                  {anniversaires.semaine.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Rien cette semaine.</p>
                  ) : (
                    <div className="space-y-2">
                      {anniversaires.semaine.map(({ profil: p, age, joursRestants, date }) => (
                        <LigneAnniversaire key={p.id} p={p} age={age + 1}
                          libelle={"dans " + joursRestants + " jour" + (joursRestants > 1 ? "s" : "") +
                            " · " + date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
                          messageAnniversaire={messageAnniversaire} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Tout le mois */}
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Tout le mois ({anniversaires.mois.length})
                  </p>
                  {anniversaires.mois.length === 0 ? (
                    <p className="text-sm text-muted-foreground italic">Aucun ce mois-ci.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {anniversaires.mois.map(({ profil: p, date }) => (
                        <span key={p.id}
                          className="text-xs font-medium px-3 py-1.5 rounded-full bg-muted/50 border border-border">
                          {date.getDate()} — {p.full_name || "(sans nom)"}
                          {p.eglise_id && (
                            <span className="text-muted-foreground"> · {nomEglise(p.eglise_id)}</span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Couverture */}
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">{anniversaires.total}</span> compte(s) ont renseigné
                    leur date de naissance ·{" "}
                    <span className="text-muted-foreground">{anniversaires.sansDate} sans date</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Les membres remplissent ce champ dans l'onglet « Modifier » de leur profil.
                  </p>
                </div>
              </div>
            )}

            {/* ═══════ FIDÈLES PAR ÉGLISE ═══════ */}
            {tab === "fideles" && (
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Chaque église avec ses serviteurs et ses fidèles inscrits.
                  Cliquez pour déplier.
                </p>
                <div className="relative mb-5">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input type="text" value={rechercheEglise}
                    onChange={(e) => setRechercheEglise(e.target.value)}
                    placeholder="Rechercher une église, une ville, un pays..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>

                {eglisesAvecComptes.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Aucune église avec des comptes pour cette recherche.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {eglisesAvecComptes.map(({ eglise: e, groupe }) => {
                      const ouvert = egliseOuverte === e.id;
                      const nbP = groupe!.pasteurs.length;
                      const nbM = groupe!.membres.length;
                      return (
                        <div key={e.id} className="rounded-xl border border-border bg-card">
                          <button onClick={() => setEgliseOuverte(ouvert ? null : e.id)}
                            className="w-full p-4 flex items-center gap-3 text-left hover:bg-muted/30 transition-colors">
                            <span className="text-2xl flex-shrink-0">{e.drapeau}</span>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground truncate">{e.nom}</p>
                              <p className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
                                <span className="truncate">{e.ville}, {e.pays}</span>
                                <span className="ml-auto flex items-center gap-2 flex-shrink-0">
                                  {nbP > 0 && <span className="text-primary font-medium">{nbP} 👨‍🏫</span>}
                                  {nbM > 0 && <span className="text-green-600 font-medium">{nbM} 🙏</span>}
                                </span>
                              </p>
                            </div>
                            {ouvert ? <ChevronDown className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
                                    : <ChevronRight className="w-4 h-4 flex-shrink-0 text-muted-foreground" />}
                          </button>

                          {ouvert && (
                            <div className="border-t border-border p-4 space-y-3">
                              {groupe!.pasteurs.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                    Serviteurs ({nbP})
                                  </p>
                                  <div className="space-y-1.5">
                                    {groupe!.pasteurs.map((p) => (
                                      <FideleRow key={p.id} p={p} accent onChangeRole={changerRole} />
                                    ))}
                                  </div>
                                </div>
                              )}
                              {groupe!.membres.length > 0 && (
                                <div>
                                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                                    Fidèles ({nbM})
                                  </p>
                                  <div className="space-y-1.5">
                                    {groupe!.membres.map((p) => (
                                      <FideleRow key={p.id} p={p} onChangeRole={changerRole} />
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ═══════ MESSAGE DU PROPHÈTE ═══════ */}
            {tab === "message" && <AdminMessageProphetique />}
            {tab === "videos" && <AdminChurchMedia />}

            {/* ═══════ STATISTIQUES ═══════ */}
            {tab === "stats" && (
              <div className="space-y-6">
                {/* Grands nombres */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-card border border-border">
                    <Users className="w-6 h-6 text-primary mb-2" />
                    <p className="text-3xl font-bold text-foreground">{profils.length}</p>
                    <p className="text-sm text-muted-foreground">Comptes totaux</p>
                  </div>
                  <div className="p-5 rounded-xl bg-card border border-border">
                    <Church className="w-6 h-6 text-primary mb-2" />
                    <p className="text-3xl font-bold text-foreground">{eglises.length}</p>
                    <p className="text-sm text-muted-foreground">Églises</p>
                  </div>
                  <div className="p-5 rounded-xl bg-card border border-border">
                    <Clock className="w-6 h-6 text-primary mb-2" />
                    <p className="text-3xl font-bold text-foreground">{stats.pasteurs}</p>
                    <p className="text-sm text-muted-foreground">Comptes avec accès Pasteur</p>
                  </div>
                </div>


              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Ligne d'anniversaire avec actions de contact ──
const LigneAnniversaire = ({
  p, age, libelle, messageAnniversaire, accent = false,
}: {
  p: Profil; age: number | null; libelle: string;
  messageAnniversaire: (nom: string) => string; accent?: boolean;
}) => {
  const tel = (p.phone ?? "").replace(/[^+\d]/g, "");
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg border flex-wrap ${
      accent ? "border-primary/40 bg-primary/5" : "border-border bg-card"
    }`}>
      {p.photo_url ? (
        <ZoomableImage src={p.photo_url} alt={p.full_name || "Membre"}
          className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          buttonClassName="rounded-full flex-shrink-0" />
      ) : (
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center flex-shrink-0">
          {(p.full_name || "?").slice(0, 1).toUpperCase()}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {p.full_name || "(sans nom)"}
          {age !== null && <span className="text-muted-foreground font-normal"> · {age} ans</span>}
        </p>
        <p className="text-xs text-muted-foreground truncate">
          {libelle}
          {p.eglise_id && " · " + (nomEglise(p.eglise_id) ?? p.eglise_id)}
        </p>
      </div>
      {tel && (
        <a href={"https://wa.me/" + tel.replace(/\+/g, "") +
             "?text=" + encodeURIComponent(messageAnniversaire(p.full_name))}
          target="_blank" rel="noreferrer"
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-green-600 text-white hover:opacity-90 transition-opacity flex-shrink-0">
          WhatsApp
        </a>
      )}
    </div>
  );
};

// ── Ligne d'un fidèle / serviteur (vue Admin par église) ──
const FideleRow = ({ p, accent = false, onChangeRole }: {
  p: Profil;
  accent?: boolean;
  onChangeRole?: (cibleId: string, nouveauRole: string, nom: string) => void;
}) => {
  const tel = (p.phone ?? "").replace(/[^+\d]/g, "");
  return (
    <div className={`flex items-center gap-3 p-2.5 rounded-lg ${accent ? "bg-primary/5" : "bg-muted/30"}`}>
      {p.photo_url ? (
        <ZoomableImage src={p.photo_url} alt={p.full_name || "Membre"}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          buttonClassName="rounded-full flex-shrink-0" />
      ) : (
        <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground text-xs font-semibold flex items-center justify-center flex-shrink-0">
          {(p.full_name || "?").slice(0, 1).toUpperCase()}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {p.full_name || "(sans nom)"}
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
          {p.ville && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{p.ville}</span>}
          {p.pays && p.pays !== p.ville && <span>· {p.pays}</span>}
        </p>
      </div>
      {onChangeRole && (
        <select
          value={p.role}
          onChange={(e) => onChangeRole(p.id, e.target.value, p.full_name || "ce compte")}
          className="text-xs rounded-lg border border-input bg-background px-2 py-1.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-shrink-0 cursor-pointer"
          title="Changer le rôle"
        >
          <option value="membre">Membre</option>
          <option value="pasteur">Pasteur</option>
          <option value="prophete">Prophète</option>
          <option value="admin">Admin</option>
        </select>
      )}
      {tel && (
        <>
          <a href={"tel:" + tel}
            className="w-7 h-7 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors flex-shrink-0"
            aria-label="Appeler">
            <Phone className="w-3.5 h-3.5" />
          </a>
          <a href={"https://wa.me/" + tel.replace(/\+/g, "")} target="_blank" rel="noreferrer"
            className="text-xs font-medium px-2 py-1.5 rounded-lg bg-green-600 text-white hover:opacity-90 transition-opacity flex-shrink-0">
            WhatsApp
          </a>
        </>
      )}
    </div>
  );
};

export default Admin;
