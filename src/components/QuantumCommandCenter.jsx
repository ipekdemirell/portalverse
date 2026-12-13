import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Orbit, Crosshair, Dna, Target, BookOpen, Gamepad2, ArrowUpRight, RadioTower, ShieldCheck } from "lucide-react";
import { getJson } from "../services/api";
import { useDiscovery } from "../context/DiscoveryContext";

const modules = [
  { path: "/portal-gun", title: "PORTAL GUN", sub: "Jump to an unknown dimension", Icon: Orbit, code: "TRANSPORT / 01", tone: "lime" },
  { path: "/dna-lab", title: "DNA LAB", sub: "Compare two lifeforms", Icon: Dna, code: "BIOMETRICS / 02", tone: "cyan" },
  { path: "/missions", title: "CITADEL MISSIONS", sub: "Complete classified assignments", Icon: Target, code: "OPERATIONS / 03", tone: "pink" },
  { path: "/passport", title: "TRAVEL PASSPORT", sub: "Collect discoveries and badges", Icon: BookOpen, code: "ARCHIVE / 04", tone: "amber" },
  { path: "/arcade", title: "QUANTUM ARCADE", sub: "Identify mystery characters", Icon: Gamepad2, code: "SIMULATION / 05", tone: "violet" },
];
export default function QuantumCommandCenter() {
  const { data } = useDiscovery();
  const [signal, setSignal] = useState({ loading: true, count: null, error: false });
  useEffect(() => {
    const controller = new AbortController();
    getJson("/character", { signal: controller.signal }).then(r => setSignal({ loading: false, count: r.info.count, error: false })).catch(() => { if (!controller.signal.aborted) setSignal({ loading: false, count: null, error: true }); });
    return () => controller.abort();
  }, []);
  const discoveries = data.characters.length + data.locations.length;
  return <section className="pv4-command relative z-10 mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-6" aria-label="Multiverse command center">
    <div className="pv4-command-head flex flex-wrap items-start justify-between gap-5">
      <div><div className="pv4-micro flex items-center gap-2"><span className="pv4-led"/> PORTALVERSE / INTERDIMENSIONAL OPERATIONS</div><h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">THE MULTIVERSE,<br/><span className="pv4-gradient">UNDER YOUR CONTROL.</span></h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">An interdimensional intelligence platform. Explore unknown worlds, analyze lifeforms and track every discovery from one command interface.</p></div>
      <div className="pv4-status"><RadioTower size={22} className="text-lime-300"/><div><strong>{signal.loading ? "CONNECTING" : signal.error ? "SIGNAL INTERRUPTED" : "LIVE API LINK"}</strong><span>{signal.count ? `${signal.count.toLocaleString()} known lifeforms` : "Rick and Morty database"}</span></div></div>
    </div>
    <div className="pv4-module-grid mt-8">{modules.map(({path,title,sub,Icon,code,tone},i) => <Link key={path} to={path} className={`pv4-module pv4-${tone}`} style={{'--pv4-delay': `${i * 75}ms`}}><div className="pv4-module-top"><span>{code}</span><ArrowUpRight size={20}/></div><div className="pv4-module-icon"><Icon size={34}/></div><h3>{title}</h3><p>{sub}</p><span className="pv4-module-action">INITIALIZE MODULE <span>↗</span></span></Link>)}</div>
    <div className="pv4-bottomline"><span><ShieldCheck size={15}/> ENCRYPTED MULTIVERSE SESSION</span><span><Crosshair size={15}/> {discoveries} DISCOVERIES LOGGED</span><span>PORTALVERSE / VERSION 4.0</span></div>
  </section>;
}
