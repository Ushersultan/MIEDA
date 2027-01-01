import { useCallback, useEffect, useState } from 'react';
import { CalendarDays, PlayCircle, RefreshCw } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useLang } from '@/contexts/LanguageContext';
import type { ChurchMedia } from '@/lib/media';
import MediaPlayer from './MediaPlayer';
import { Button } from './ui/button';

export default function ProphetMessages() {
  const { lang } = useLang();
  const fr = lang !== 'en';
  const [items, setItems] = useState<ChurchMedia[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    const result = await supabase.from('church_media').select('*').eq('published', true).eq('collection', 'prophete').order('message_date', { ascending: false, nullsFirst: false }).order('created_at', { ascending: false }).limit(100);
    setFailed(Boolean(result.error));
    if (!result.error) setItems(result.data ?? []);
    setLoading(false);
  }, []);
  useEffect(() => {
    void load();
    const timer = window.setInterval(() => { if (!document.hidden) void load(); }, 60000);
    const refresh = () => { if (!document.hidden) void load(); };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => { clearInterval(timer); window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh); };
  }, [load]);
  const current = items.find(item => item.id === selected) ?? items[0];
  const date = (value?: string | null) => value ? new Intl.DateTimeFormat(fr ? 'fr-FR' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value + 'T12:00:00Z')) : '';
  return <section aria-label={fr ? 'Messages du Prophète' : 'Messages from the Prophet'} className="space-y-7 pb-12 border-b border-border">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">MIEDA · {fr ? 'Paroles de foi' : 'Words of faith'}</p><h2 className="text-3xl md:text-4xl font-bold mt-3">{fr ? 'Messages du Prophète' : 'Messages from the Prophet'}</h2><p className="mt-3 text-muted-foreground max-w-2xl">{fr ? 'Retrouvez les messages vidéo du Révérend Docteur Prophète DJEHA Kouadio, classés par date, pour nourrir votre méditation.' : 'Watch dated video messages from Reverend Doctor Prophet DJEHA Kouadio to enrich your meditation.'}</p></div><Button variant="outline" onClick={() => void load()} aria-label={fr ? 'Actualiser les messages' : 'Refresh messages'}><RefreshCw className="w-4 h-4 mr-2"/>{fr ? 'Actualiser' : 'Refresh'}</Button></div>
    {loading && <p role="status">{fr ? 'Chargement des messages…' : 'Loading messages…'}</p>}
    {failed && <p role="status">{fr ? 'Les messages sont momentanément indisponibles. Réessayez avec Actualiser.' : 'Messages are temporarily unavailable. Please refresh.'}</p>}
    {current && <article className="rounded-3xl border bg-card overflow-hidden shadow-sm"><div className="p-5 md:p-7 space-y-4"><div className="flex items-center gap-2 text-sm text-primary"><CalendarDays className="w-4 h-4"/><time dateTime={current.message_date ?? undefined}>{date(current.message_date)}</time></div><h3 className="text-2xl font-bold">{current.title}</h3><p className="text-sm text-muted-foreground">{current.author || 'Rév. Dr Prophète DJEHA Kouadio'}</p><MediaPlayer url={current.url} title={current.title} kind={current.kind}/><p className="text-muted-foreground whitespace-pre-line leading-relaxed">{current.description}</p></div></article>}
    {items.length > 1 && <div className="grid gap-4 sm:grid-cols-2">{items.map(item => <button type="button" key={item.id} aria-pressed={current?.id === item.id} onClick={() => setSelected(item.id)} className={`rounded-2xl border p-5 text-left transition-colors hover:border-primary ${current?.id === item.id ? 'border-primary bg-primary/5' : 'bg-card'}`}><time className="text-sm text-muted-foreground" dateTime={item.message_date ?? undefined}>{date(item.message_date)}</time><span className="flex items-start gap-3 mt-3"><PlayCircle className="w-6 h-6 shrink-0 text-primary"/><span className="font-semibold">{item.title}</span></span></button>)}</div>}
    {!loading && !failed && !items.length && <p className="rounded-2xl bg-muted p-6">{fr ? 'Les prochains messages vidéo du Prophète seront disponibles ici.' : 'Upcoming video messages from the Prophet will appear here.'}</p>}
  </section>;
}
