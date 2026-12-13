import { useCallback, useEffect, useState } from "react";
import { Gamepad2, RefreshCw, Trophy, Zap, Shield, ArrowRight } from "lucide-react";
import { getJson } from "../services/api";
import { useDiscovery } from "../context/DiscoveryContext";
import PortalLink from "../components/PortalLink";

const BEST_KEY = "portalverse_arcade_best_v1";
const readBest = () => { try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; } };
function shuffle(items) { const a = [...items]; for (let i=a.length-1; i>0; i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
export default function Arcade() {
  const [round, setRound] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(readBest);
  const [number, setNumber] = useState(0);
  const { record } = useDiscovery();
  const loadRound = useCallback(async () => {
    setLoading(true); setError(""); setSelected(null);
    try {
      const info = await getJson("/character");
      const max = info.info.count;
      const ids = new Set();
      while (ids.size < Math.min(4,max)) ids.add(1 + Math.floor(Math.random()*max));
      const response = await getJson(`/character/${[...ids].join(",")}`);
      const characters = Array.isArray(response) ? response : [response];
      const options = shuffle(characters);
      const answer = options[Math.floor(Math.random()*options.length)];
      setRound({ answer, options }); setNumber(n => n+1);
    } catch (e) { setError(e.message || "Scanner offline. Please try again."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { document.title = "Quantum Arcade | Portalverse"; loadRound(); }, [loadRound]);
  function choose(id) {
    if (selected !== null || !round) return;
    setSelected(id);
    if (id === round.answer.id) {
      const next = score + 100 + streak * 25;
      setScore(next); setStreak(s=>s+1); record("characters",id);
      if (next > best) { setBest(next); try { localStorage.setItem(BEST_KEY,String(next)); } catch { /* Storage can be disabled. */ } }
    } else { setStreak(0); }
  }
  return <main className="pv4-arcade mx-auto min-h-[85vh] max-w-6xl px-5 pb-20 pt-12 text-white">
    <div className="pv4-micro flex items-center gap-2"><span className="pv4-led"/> CITADEL TRAINING SIMULATOR / LIVE API</div>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-5"><div><h1 className="text-5xl font-black leading-none sm:text-7xl">QUANTUM <span className="pv4-gradient">ARCADE</span></h1><p className="mt-4 max-w-xl text-slate-300">A mysterious lifeform has entered the scanner. Identify it using the live Rick and Morty database. Correct answers build your streak.</p></div><Gamepad2 size={65} className="text-lime-300"/></div>
    <div className="mt-8 grid grid-cols-3 gap-3">{[["SCORE",score,Zap],["BEST",best,Trophy],["STREAK",streak,Shield]].map(([label,value,Icon])=><div key={label} className="pv4-score"><Icon size={19}/><span>{label}</span><strong>{value}</strong></div>)}</div>
    <section className="pv4-game-stage mt-7" aria-live="polite">
      <div className="pv4-game-heading"><span>CASE FILE // {String(number).padStart(3,"0")}</span><span>{loading ? "SCANNING…" : selected !== null ? "SCAN COMPLETE" : "AWAITING IDENTIFICATION"}</span></div>
      {loading ? <div className="pv4-loading"><div className="pv4-loader"/><p>DECODING INTERDIMENSIONAL SIGNAL...</p></div> : error ? <div className="py-20 text-center"><p role="alert" className="text-rose-300">{error}</p><button onClick={loadRound} className="pv4-big-button mt-6">RETRY CONNECTION</button></div> : round && <>
        <div className="pv4-mystery"><div className="pv4-portrait"><img src={round.answer.image} alt={selected === null ? "Mystery character silhouette" : round.answer.name} className={selected === null ? "pv4-hidden-identity" : "pv4-revealed"}/><div className="pv4-scanline"/></div><div className="pv4-mystery-copy"><span className="pv4-micro">UNKNOWN LIFEFORM DETECTED</span><h2>{selected === null ? "WHO IS THIS?" : round.answer.name}</h2><p>SPECIES: {round.answer.species} · STATUS: {round.answer.status}</p><p>ORIGIN: {round.answer.origin.name}</p>{selected !== null && <PortalLink to={`/characters/${round.answer.id}`} className="mt-4 inline-flex items-center gap-2 text-lime-300 underline">OPEN FULL DOSSIER <ArrowRight size={16}/></PortalLink>}</div></div>
        <div className="pv4-answer-grid">{round.options.map((c,i)=><button type="button" key={c.id} disabled={selected!==null} onClick={()=>choose(c.id)} className={`pv4-answer ${selected!==null && c.id===round.answer.id ? "pv4-correct" : ""} ${selected===c.id && c.id!==round.answer.id ? "pv4-wrong" : ""}`}><span>0{i+1}</span>{c.name}<ArrowRight size={17}/></button>)}</div>
        {selected !== null && <div className="pv4-feedback"><strong className={selected===round.answer.id ? "text-lime-300" : "text-rose-300"}>{selected===round.answer.id ? "✓ IDENTITY CONFIRMED — +POINTS" : "✕ INCORRECT IDENTIFICATION"}</strong><button onClick={loadRound} className="pv4-big-button">NEXT SIGNAL <ArrowRight size={17}/></button></div>}
      </>}
    </section>
    <p className="mt-5 text-center text-xs text-slate-400">Scores are stored locally on your device. Character profiles are loaded from the public API.</p>
  </main>;
}
