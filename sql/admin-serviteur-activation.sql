-- Contacts are never embedded in browser/mobile assets. Import them privately via the administrator.
create table if not exists public.pastor_contacts (
  eglise_id text not null,
  nom text not null,
  telephone text not null,
  primary key (eglise_id, nom)
);
alter table public.pastor_contacts enable row level security;
revoke all on public.pastor_contacts from public, anon, authenticated;
grant select on public.pastor_contacts to authenticated;
grant all on public.pastor_contacts to service_role;
create policy "Registered accounts read pastoral contacts" on public.pastor_contacts
  for select to authenticated
  using ((select auth.uid()) is not null and not coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false));

alter table public.registre_serviteurs add column if not exists actif boolean not null default true;
alter table public.registre_serviteurs add column if not exists compte_id uuid references public.profiles(id) on delete set null;
create unique index if not exists registre_serviteurs_compte_unique on public.registre_serviteurs(compte_id) where compte_id is not null;

create or replace function public.admin_activer_serviteur(p_user_id uuid, p_eglise_id text, p_nom text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_role text; v_compte uuid;
begin
 if auth.uid() is null or public.my_role() is distinct from 'admin'
 or (auth.jwt()->>'aal') is distinct from 'aal2'
 or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return 'refuse'; end if;
 if p_user_id is null or p_user_id=auth.uid() then return 'refuse'; end if;
 select role into v_role from public.profiles where id=p_user_id for update;
 if not found then return 'compte_introuvable'; end if;
 if v_role is distinct from 'membre' then return 'role_existant'; end if;
 if not exists(select 1 from auth.users where id=p_user_id and not coalesce(is_anonymous,false)) then return 'refuse'; end if;
 select compte_id into v_compte from public.registre_serviteurs
 where eglise_id=p_eglise_id and nom=p_nom and actif for update;
 if not found then return 'serviteur_introuvable'; end if;
 if v_compte is not null and v_compte<>p_user_id then return 'deja_associe'; end if;
 if exists(select 1 from public.registre_serviteurs where compte_id=p_user_id and (eglise_id<>p_eglise_id or nom<>p_nom)) then return 'compte_deja_associe'; end if;
 update public.profiles set role='pasteur',eglise_id=p_eglise_id where id=p_user_id;
 update public.registre_serviteurs set compte_id=p_user_id where eglise_id=p_eglise_id and nom=p_nom;
 return 'ok';
end; $$;
revoke all on function public.admin_activer_serviteur(uuid,text,text) from public,anon;
grant execute on function public.admin_activer_serviteur(uuid,text,text) to authenticated;

-- Retire the old self-service code flow, including in older Android releases.
create or replace function public.activer_code_pasteur(p_code text)
returns text language plpgsql set search_path = '' as $$
begin return 'activation_manuelle_requise'; end; $$;
revoke all on function public.activer_code_pasteur(text) from public,anon;
grant execute on function public.activer_code_pasteur(text) to authenticated;
create or replace function public.admin_generer_code(p_eglise_id text,p_description text)
returns text language plpgsql set search_path = '' as $$
begin return 'activation_manuelle_requise'; end; $$;
revoke all on function public.admin_generer_code(text,text) from public,anon,authenticated;
create or replace function public.admin_promouvoir_pasteur(p_user_id uuid,p_eglise_id text)
returns text language plpgsql set search_path = '' as $$
begin return 'activation_manuelle_requise'; end; $$;
revoke all on function public.admin_promouvoir_pasteur(uuid,text) from public,anon,authenticated;

create or replace view public.v_serviteurs_a_activer with (security_invoker = true) as
select p.id as user_id, p.full_name as nom_compte, p.eglise_id as eglise_choisie,
 r.eglise_id as eglise_registre, r.nom as nom_registre,
 cardinality(array(select unnest(public.tokens_nom(p.full_name)) intersect select unnest(public.tokens_nom(r.nom)))) as mots_communs,
 p.eglise_id is not null and p.eglise_id=r.eglise_id as meme_eglise
from public.profiles p join public.registre_serviteurs r
 on cardinality(array(select unnest(public.tokens_nom(p.full_name)) intersect select unnest(public.tokens_nom(r.nom))))>=2
where p.role='membre' and coalesce(p.full_name,'')<>'' and r.actif;
