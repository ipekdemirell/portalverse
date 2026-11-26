import { CalendarDays, Radio } from "lucide-react";
import PortalLink from "./PortalLink";

export default function EpisodeTimeline({ episodes }) {
  if (!episodes.length) return null;
  const sorted = [...episodes].sort((a,b)=>a.episode.localeCompare(b.episode));
  return <section className="pv-panel mb-10 rounded-3xl p-5 sm:p-8" aria-label="Episode broadcast timeline">
    <div className="mb-7 flex items-center gap-3"><Radio className="text-lime-400"/><div><p className="pv-eyebrow">CHRONOLOGICAL SIGNAL FEED</p><h2 className="text-2xl font-black">BROADCAST TIMELINE</h2></div></div>
    <div className="relative ml-3 border-l border-lime-400/30 pl-7 sm:ml-5 sm:pl-10">{sorted.map((episode,index)=><div key={episode.id} className="pv-timeline-item relative pb-6 last:pb-0"><span className="pv-timeline-node absolute -left-[35px] top-2 sm:-left-[47px]"/><PortalLink to={`/episodes/${episode.id}`} className="group block rounded-2xl border border-white/10 bg-[#0a211d]/80 p-4 transition hover:border-lime-400/60 hover:bg-lime-400/5"><div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-xs font-bold tracking-widest text-cyan-300">{episode.episode}</span><span className="flex items-center gap-2 text-xs text-slate-400"><CalendarDays size={13}/>{episode.air_date}</span></div><h3 className="mt-2 text-lg font-bold transition group-hover:text-lime-300">{episode.name}</h3><p className="mt-2 font-mono text-[10px] tracking-widest text-lime-400/70">TRANSMISSION #{String(index+1).padStart(2,"0")} · VIEW FILE ↗</p></PortalLink></div>)}</div>
    <p className="mt-5 text-xs text-slate-400">Showing episodes from the current API result page. Use search, season filter or pagination to explore more.</p>
  </section>;
}
