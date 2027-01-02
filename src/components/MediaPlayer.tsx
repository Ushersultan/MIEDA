import { youtubeId, validMediaUrl } from '@/lib/media';
import { Button } from '@/components/ui/button';
import { openMedia } from '@/lib/open-media';
import { useRef, useState } from 'react';
import { useLang } from '@/contexts/LanguageContext';

// The first file of a numbered series ends in -part-1-of-N.mp4.
function Chapters({ url, title, count }: { url: string; title: string; count: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [part, setPart] = useState(1);
  const [failed, setFailed] = useState(false);
  const label = useLang().lang === 'en' ? 'Part' : 'Partie';
  function playPart(n: number) {
    const player = video.current;
    if (!player || n > count) return;
    setFailed(false);
    setPart(n);
    player.src = url.replace('-part-1-of-' + count + '.mp4', '-part-' + n + '-of-' + count + '.mp4');
    void player.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
  }
  return <div className="space-y-3">
    <video ref={video} src={url} controls playsInline preload="metadata"
      className="aspect-video w-full rounded-2xl bg-black" aria-label={title + ' · ' + label + ' ' + part}
      onError={() => setFailed(true)} onEnded={() => playPart(part + 1)} />
    {failed && <p role="alert">{label === 'Part' ? 'Playback failed. Select a part to retry.' : 'Lecture impossible. Sélectionnez une partie pour réessayer.'}</p>}
    <div className="flex flex-wrap gap-2">
      {Array.from({length: count}, (_, i) => i + 1).map(n =>
        <Button type="button" key={n} aria-pressed={part === n} variant={part === n ? 'default' : 'outline'}
          onClick={() => playPart(n)}>{label} {n}</Button>)}
    </div>
  </div>;
}
export default function MediaPlayer({ url, title, kind = 'youtube' }: { url: string; title: string; kind?: 'youtube' | 'mp4' }) {
  const valid = validMediaUrl(url, kind);
  const series = valid && kind === 'mp4' && url.match(/-part-1-of-([2-9]|[1-2][0-9])\.mp4$/);
  if (series) return <Chapters key={url} url={url} title={title} count={Number(series[1])} />;
  const id = youtubeId(url);
  const watch = id ? `https://www.youtube.com/watch?v=${id}` : url;
  const embed = id ? `https://www.youtube.com/embed/${id}?playsinline=1&origin=${encodeURIComponent(window.location.origin)}` : '';
  return <div className="space-y-3">
    <div className="aspect-video min-h-[200px] rounded-2xl overflow-hidden bg-black">
      {kind === 'mp4' && valid ? <video key={url} src={url} controls playsInline preload="metadata" className="w-full h-full" aria-label={title}/>
        : id ? <iframe key={embed} src={embed} title={title} className="w-full h-full" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>
        : <p className="text-white p-5">Le lecteur est indisponible.</p>}
    </div>
    <Button disabled={!valid} variant="outline" onClick={() => void openMedia(watch)}>{kind === 'youtube' ? 'Ouvrir sur YouTube' : 'Ouvrir la vidéo'}</Button>
  </div>;
}
