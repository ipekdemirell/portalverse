import { useState } from "react";
import { Radar, ScanLine, Orbit, ArrowUpRight } from "lucide-react";
import { usePortal } from "./PortalProvider";

const targets = [
  { name: "Lifeforms", path: "/characters", x: "24%", y: "35%" },
  { name: "Episodes", path: "/episodes", x: "73%", y: "28%" },
  { name: "Dimensions", path: "/locations", x: "65%", y: "72%" },
];
export default function GalaxyRadar() {
  const { travelTo } = usePortal();
  const [selected, setSelected] = useState(0);
  return (
    <section className="mx-auto max-w-7xl px-6 py-20" aria-label="Interactive multiverse radar">
      <div className="mb-8 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-cyan-300"><Radar size={18}/> INTERDIMENSIONAL RADAR / LIVE SCAN</div>
      <div className="grid items-center gap-10 rounded-3xl border border-cyan-300/20 bg-[#0e2925]/90 p-6 md:grid-cols-2 md:p-10">
        <div className="relative mx-auto aspect-square w-full max-w-[390px] overflow-hidden rounded-full border border-cyan-300/40 bg-[radial-gradient(circle,#103b32_0%,#061914_72%)] shadow-[0_0_70px_rgba(34,211,238,.12)]">
          <div className="absolute inset-[14%] rounded-full border border-dashed border-cyan-300/30"/><div className="absolute inset-[30%] rounded-full border border-cyan-300/25"/>
          <div className="radar-sweep pointer-events-none absolute inset-0 rounded-full"/>
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-cyan-300/20"/><div className="pointer-events-none absolute left-0 top-1/2 h-px w-full bg-cyan-300/20"/>
          {targets.map((target,i)=><button key={target.path} type="button" onClick={()=>setSelected(i)} aria-label={`Scan ${target.name}`} style={{left:target.x,top:target.y}} className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 p-2 transition hover:scale-125 focus-visible:outline-2 focus-visible:outline-cyan-300 ${selected===i?'border-lime-300 bg-lime-300/30 shadow-[0_0_22px_#a3e635]':'border-cyan-300 bg-cyan-300/20'}`}><span className="block h-2 w-2 rounded-full bg-white"/></button>)}
          <Orbit className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-lime-300" size={25}/>
        </div>
        <div><div className="mb-5 flex items-center gap-2 text-lime-300"><ScanLine size={20}/><span className="font-mono text-xs tracking-widest">SIGNAL ACQUIRED</span></div><h2 className="text-3xl font-black sm:text-4xl">EXPLORE THE <span className="text-cyan-300">UNKNOWN.</span></h2><p className="mt-5 leading-7 text-slate-300">Select a glowing signal on the radar to lock onto a database. This is a stylized navigation scanner, not a map of real coordinates.</p><p className="mt-8 font-mono text-sm text-lime-300">TARGET: {targets[selected].name.toUpperCase()}</p><button type="button" onClick={()=>travelTo(targets[selected].path)} className="mt-5 inline-flex items-center gap-3 rounded-xl bg-lime-400 px-6 py-4 font-black text-[#071411] transition hover:bg-lime-300">OPEN TARGET DATABASE <ArrowUpRight size={19}/></button></div>
      </div>
    </section>
  );
}
