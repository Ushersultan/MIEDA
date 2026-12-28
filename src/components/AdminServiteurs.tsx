import { useEffect, useMemo, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { registreServiteurs } from "@/data/registre-serviteurs";
import { nomEglise } from "@/lib/serviteurs";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Search, ShieldCheck } from "lucide-react";

type Account = { id: string; full_name: string; role: string; eglise_id: string | null; ville: string; };
const db = supabase as SupabaseClient;
const keyFor = (eglise: string, nom: string) => JSON.stringify([eglise, nom]);
export default function AdminServiteurs({ comptes, onActivated }: { comptes: Account[]; onActivated: () => void }) {
  const [search, setSearch] = useState("");
  const [selection, setSelection] = useState<Record<string, string>>({});
  const [linked, setLinked] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const { toast } = useToast();
  useEffect(() => {
    let cancelled = false;
    db.from("registre_serviteurs").select("eglise_id, nom, compte_id").eq("actif", true).then(({ data, error }) => {
      if (cancelled) return;
      setFailed(Boolean(error));
      setLinked(Object.fromEntries((data ?? []).filter(r => r.compte_id).map(r => [keyFor(r.eglise_id, r.nom), r.compte_id])));
    });
    return () => { cancelled = true; };
  }, [comptes]);
  const members = useMemo(() => comptes.filter(p => p.role === "membre").sort((a,b) => a.full_name.localeCompare(b.full_name, "fr")), [comptes]);
  const filtered = useMemo(() => {
    const q = search.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    return registreServiteurs.filter(r => (r.nom + " " + r.titre + " " + (nomEglise(r.eglise_id) ?? "")).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(q));
  }, [search]);
  const activate = async (eglise: string, nom: string) => {
    const key = keyFor(eglise, nom);
    const account = members.find(p => p.id === selection[key]);
    if (!account || !window.confirm(`Activer l’Espace Pasteur de ${account.full_name} pour ${nom}, à ${nomEglise(eglise)} ? Vérifiez que ce compte appartient bien au serviteur.`)) return;
    setBusy(true);
    try {
      const { data, error } = await db.rpc("admin_activer_serviteur", { p_user_id: account.id, p_eglise_id: eglise, p_nom: nom });
      if (error) throw error;
      const errors: Record<string,string> = {
        refuse: "Activation réservée à l’administrateur avec double authentification.",
        role_existant: "Ce compte possède déjà un rôle. Actualisez la liste avant de continuer.",
        compte_introuvable: "Le compte n’existe plus.", serviteur_introuvable: "Cette affectation n’est pas active dans le registre.",
        deja_associe: "Ce serviteur est déjà associé à un autre compte.", compte_deja_associe: "Ce compte est déjà associé à un autre serviteur.",
      };
      if (data !== "ok") throw new Error(errors[data] ?? "Activation non effectuée.");
      setLinked(prev => ({ ...prev, [key]: account.id }));
      toast({ title: "Espace Pasteur activé", description: `${account.full_name} dispose maintenant des fonctionnalités Pasteur pour ${nomEglise(eglise)}.` });
      onActivated();
    } catch (e: unknown) { toast({ title: "Activation impossible", description: e instanceof Error ? e.message : "Réessayez.", variant: "destructive" }); }
    finally { setBusy(false); }
  };
  return <div className="space-y-6">
    <div><h2 className="text-xl font-semibold">Registre et activation des serviteurs</h2><p className="mt-2 text-sm text-muted-foreground">Tous les serviteurs du registre sont éligibles à l’Espace Pasteur, quel que soit leur ministère. Ils créent leur compte, puis vous sélectionnez le compte correspondant et confirmez l’activation. Aucun code ni activation automatique.</p></div>
    {failed && <p role="alert" className="text-destructive">Impossible de charger les associations. Actualisez avant d’activer un compte.</p>}
    <label className="block"><span className="text-sm font-medium">Rechercher un serviteur ou une église</span><div className="relative mt-2"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true"/><input value={search} onChange={e => setSearch(e.target.value)} className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-3" /></div></label>
    <p className="text-sm text-muted-foreground">{filtered.length} affectations · {members.length} comptes membres disponibles</p>
    <div className="space-y-4">{filtered.map(r => {
      const key = keyFor(r.eglise_id,r.nom);
      const associated = comptes.find(p => p.id === linked[key]);
      return <article key={key} className="rounded-xl border border-border bg-card p-4 space-y-3">
        <div><h3 className="font-semibold">{r.nom}</h3><p className="text-sm text-muted-foreground">{r.titre} · {nomEglise(r.eglise_id)}</p></div>
        {associated && associated.role !== "membre" ? <p className="flex items-center gap-2 text-sm text-primary"><ShieldCheck className="h-4 w-4"/>Compte activé : {associated.full_name}</p> : <div className="flex flex-col gap-3 sm:flex-row">
          <select aria-label={`Compte à activer pour ${r.nom} — ${r.eglise_id}`} value={selection[key] ?? ""} onChange={e => setSelection(prev => ({...prev,[key]:e.target.value}))} className="min-w-0 flex-1 rounded-lg border border-input bg-background p-2 text-sm" disabled={busy || failed}>
            <option value="">Choisir le compte du serviteur</option>
            {members.map(p => <option key={p.id} value={p.id}>{p.full_name || "Sans nom"} · {p.ville || "Ville non renseignée"} · {nomEglise(p.eglise_id) ?? "Sans église"}</option>)}
          </select>
          <Button disabled={busy || failed || !selection[key]} onClick={() => activate(r.eglise_id,r.nom)}>Activer l’Espace Pasteur</Button>
        </div>}
        {!associated && <p className="text-sm text-muted-foreground">Si le compte n’apparaît pas, invitez le serviteur à s’inscrire. Les comptes déjà Pasteur, Prophète ou Admin se gèrent dans « Utilisateurs ».</p>}
      </article>;
    })}</div>
    {filtered.length === 0 && <p>Aucun serviteur ne correspond à cette recherche.</p>}
  </div>;
}
