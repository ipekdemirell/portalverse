import { useEffect, useState } from "react";
import { Target, Trophy, RefreshCw } from "lucide-react";
import { getJson } from "../services/api";
import { useDiscovery } from "../context/DiscoveryContext";
import PortalLink from "../components/PortalLink";

const challenges = [
  { id: "alive-human", title: "Earthling Recon", description: "Find an alive human character.", matches: c => c.status === "Alive" && c.species === "Human" },
  { id: "alien", title: "Extraterrestrial Contact", description: "Find a character whose species is Alien.", matches: c => c.species === "Alien" },
  { id: "rick", title: "Rick Identification", description: "Locate a character whose name includes Rick.", matches: c => c.name.toLowerCase().includes("rick") },
  { id: "robot", title: "Synthetic Lifeform", description: "Identify a robot character.", matches: c => c.species === "Robot" },
];
export default function Missions() {
  const [query,setQuery] = useState(""); const [found,setFound] = useState(null); const [error,setError] = useState(""); const [loading,setLoading] = useState(false);
  const { data,record } = useDiscovery();
  const [mission,setMission] = useState(() => challenges[Math.floor(Math.random()*challenges.length)]);
  useEffect(() => { document.title = "Citadel Missions | Portalverse"; }, []);
  function next() { setMission(challenges[Math.floor(Math.random()*challenges.length)]); setQuery(""); setFound(null); setError(""); }
  async function verify(e) {
    e.preventDefault(); if (!query.trim()) return;
    setLoading(true); setError(""); setFound(null);
    try { const result = await getJson(`/character?name=${encodeURIComponent(query.trim())}`);
      const match = result.results.find(mission.matches);
      if (match) { setFound(match); record("missions", mission.id); record("characters", match.id); }
      else setError("No matching character found. Try another name!");
    } catch (err) { setError(err.message.includes("404") ? "No matching character found." : "Scanner unavailable. Please retry."); }
    finally { setLoading(false); }
  }
  return <main className="mx-auto min-h-[80vh] max-w-4xl px-5 py-14 text-white"><div className="text-center"><Target size={46} className="mx-auto text-lime-400"/><h1 className="mt-4 text-5xl font-black">CITADEL <span className="text-lime-400">MISSIONS</span></h1><p className="mt-4 text-slate-300">Complete intelligence missions using real multiverse data. Earn a badge for each unique mission.</p></div><div className="mt-10 rounded-3xl border border-lime-400/40 bg-[#0b2922]/95 p-7 md:p-10"><div className="flex flex-wrap justify-between gap-3"><span className="text-xs font-bold tracking-[.3em] text-lime-400">INCOMING TRANSMISSION</span><span className="flex items-center gap-2 text-amber-300"><Trophy size={17}/>{data.missions.length}/{challenges.length} badges</span></div><h2 className="mt-6 text-3xl font-black">{mission.title}</h2><p className="mt-3 text-lg text-slate-300">{mission.description}</p><form onSubmit={verify} className="mt-8 flex flex-col gap-3 sm:flex-row"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Enter a character name..." className="min-w-0 flex-1 rounded-xl border border-white/20 bg-black/40 px-4 py-3 outline-none focus:border-lime-400"/><button disabled={loading} className="rounded-xl bg-lime-400 px-6 py-3 font-black text-black disabled:opacity-50">{loading ? "SCANNING..." : "VERIFY TARGET"}</button></form>{error && <p role="alert" className="mt-4 text-rose-300">{error}</p>}{found && <div className="mt-6 flex items-center gap-4 rounded-2xl border border-lime-400/40 bg-lime-400/10 p-4"><img src={found.image} alt={found.name} className="h-20 w-20 rounded-xl"/><div><p className="font-black text-lime-300">MISSION COMPLETE ✓</p><PortalLink to={`/characters/${found.id}`} className="underline">{found.name}</PortalLink><p className="text-xs text-slate-300">Badge recorded in your passport.</p></div></div>}<button onClick={next} className="mt-6 flex items-center gap-2 text-sm text-cyan-300 hover:underline"><RefreshCw size={16}/> Request another mission</button></div><div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{challenges.map(c => <div key={c.id} className={`rounded-xl border p-4 text-center text-sm ${data.missions.includes(c.id) ? "border-lime-400/60 bg-lime-400/10 text-lime-300" : "border-white/10 bg-white/5 text-slate-400"}`}><Trophy className="mx-auto mb-2"/>{c.title}</div>)}</div></main>;
}
