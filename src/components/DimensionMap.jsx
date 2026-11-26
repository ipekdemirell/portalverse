import { useEffect, useState } from "react";
import { ArrowUpRight, Compass, MapPin, Orbit, Radar } from "lucide-react";
import PortalLink from "./PortalLink";

const positions = [[16,23],[43,15],[77,29],[28,64],[58,72],[85,62],[52,42],[11,83]];
export default function DimensionMap({ locations = [] }) {
  const [selectedId, setSelectedId] = useState(null);
  const nodes = locations.slice(0,8);
  const current = nodes.find(node=>node.id===selectedId) || nodes[0];
  useEffect(()=>{ if(nodes.length && !nodes.some(node=>node.id===selectedId)) setSelectedId(nodes[0].id); },[locations,selectedId]);
  if(!nodes.length) return null;
  return <section className="pv-panel mb-12 overflow-hidden rounded-3xl p-5 sm:p-8" aria-label="Interactive dimension explorer map">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3 text-cyan-300"><Orbit size={22}/><div><p className="pv-eyebrow">C-137 NAVIGATION SYSTEM</p><h2 className="text-xl font-black text-white sm:text-2xl">INTERDIMENSIONAL STAR MAP</h2></div></div><span className="flex items-center gap-2 font-mono text-xs text-lime-300"><Radar size={16}/> {nodes.length} SIGNALS DETECTED</span></div>
    <p className="mb-6 max-w-2xl text-sm text-slate-300">Choose a glowing signal to inspect a location, then open its full archive. Map coordinates are decorative, not real astronomical positions.</p>
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="pv-galaxy-map relative min-h-[350px] overflow-hidden rounded-2xl border border-cyan-300/20 sm:min-h-[420px]">
        <div className="pv-galaxy-rings pointer-events-none absolute inset-0" aria-hidden="true"/><div className="pv-map-sweep pointer-events-none absolute inset-0" aria-hidden="true"/>
        {nodes.map((node,i)=><button key={node.id} type="button" onClick={()=>setSelectedId(node.id)} aria-label={`Inspect ${node.name}`} aria-pressed={current.id===node.id} style={{left:`${positions[i][0]}%`,top:`${positions[i][1]}%`}} className={`pv-map-node group absolute -translate-x-1/2 -translate-y-1/2 rounded-full border p-3 focus-visible:outline-2 focus-visible:outline-lime-300 ${current.id===node.id?'pv-map-node-active border-lime-300 bg-lime-300/25':'border-cyan-300/50 bg-cyan-300/10'}`}><span className="block h-3 w-3 rounded-full bg-cyan-200"/><span className="pointer-events-none absolute left-1/2 top-full mt-2 w-max max-w-36 -translate-x-1/2 rounded-md bg-[#071411]/90 px-2 py-1 text-center font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{node.name}</span></button>)}
        <span className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-cyan-300/70">SCANNING LOCAL DIMENSIONS · LIVE</span>
      </div>
      <div className="flex flex-col justify-center rounded-2xl border border-lime-400/15 bg-[#071411]/70 p-6 sm:p-8"><div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/30 bg-lime-400/10"><Compass size={27} className="text-lime-300"/></div><p className="pv-eyebrow">SIGNAL LOCKED · LOCATION #{current.id}</p><h3 className="mt-3 break-words text-3xl font-black">{current.name}</h3><p className="mt-5 flex items-center gap-2 text-sm text-slate-300"><MapPin size={16} className="text-cyan-300"/>{current.dimension || 'Unknown dimension'}</p><p className="mt-2 text-sm text-cyan-300">TYPE: {current.type || 'Unknown'}</p><PortalLink to={`/locations/${current.id}`} className="pv-primary mt-8 inline-flex items-center justify-center gap-2 self-start rounded-xl px-5 py-3 text-sm font-black">OPEN DIMENSION <ArrowUpRight size={17}/></PortalLink></div>
    </div>
  </section>;
}
