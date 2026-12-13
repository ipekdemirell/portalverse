import { useEffect, useState } from "react";
import { Dna, Search } from "lucide-react";
import { getJson } from "../services/api";
import { useDiscovery } from "../context/DiscoveryContext";
import PortalLink from "../components/PortalLink";

function CharacterPicker({ label, onPick }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!query.trim()) { return; }
    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      try { const data = await getJson(`/character?name=${encodeURIComponent(query.trim())}`, { signal: controller.signal }); setResults(data.results.slice(0, 8)); setError(""); }
      catch (err) { if (!controller.signal.aborted) { setResults([]); setError(err.message.includes("404") ? "No matches" : "Search unavailable"); } }
    }, 350);
    return () => { clearTimeout(timeout); controller.abort(); };
  }, [query]);
  return <div><label className="mb-2 block text-sm font-bold text-lime-300">{label}</label><div className="flex items-center gap-2 rounded-xl border border-white/20 bg-black/40 px-3"><Search size={18}/><input value={query} onChange={e => { setQuery(e.target.value); if (!e.target.value) setResults([]); }} placeholder="Search a character..." className="w-full bg-transparent py-3 text-white outline-none" /></div>{error && <p className="mt-2 text-sm text-slate-400">{error}</p>}<div className="mt-2 max-h-52 overflow-auto rounded-xl bg-[#103329]">{results.map(c => <button key={c.id} onClick={() => { onPick(c); setQuery(c.name); setResults([]); }} className="flex w-full items-center gap-3 border-b border-white/10 p-2 text-left hover:bg-lime-400/10"><img src={c.image} alt="" className="h-9 w-9 rounded-lg"/><span>{c.name}</span></button>)}</div></div>;
}
export default function DNALab() {
  const [left, setLeft] = useState(null); const [right, setRight] = useState(null);
  const { record } = useDiscovery();
  useEffect(() => { document.title = "DNA Lab | Portalverse"; }, []);
  useEffect(() => { if (left && right) { record("characters", left.id); record("characters", right.id); } }, [left, right]);
  const fields = [["Status", "status"], ["Species", "species"], ["Gender", "gender"], ["Origin", "origin"], ["Last location", "location"]];
  const show = (c, field) => typeof c[field] === "object" ? c[field]?.name : c[field];
  return <main className="mx-auto min-h-[80vh] max-w-6xl px-5 py-14 text-white"><div className="text-center"><Dna size={46} className="mx-auto text-lime-400"/><h1 className="mt-4 text-5xl font-black">MULTIVERSE <span className="text-lime-400">DNA LAB</span></h1><p className="mt-4 text-slate-300">Select two characters to compare their live biological dossiers.</p></div><div className="mt-10 grid gap-6 md:grid-cols-2"><CharacterPicker label="SPECIMEN A" onPick={setLeft}/><CharacterPicker label="SPECIMEN B" onPick={setRight}/></div><div className="mt-8 grid gap-6 md:grid-cols-2">{[left,right].map((c,i) => <div key={i} className="min-h-72 rounded-3xl border border-lime-400/25 bg-[#0b2922]/90 p-6">{c ? <><img src={c.image} alt={c.name} className="mx-auto h-44 w-44 rounded-2xl border-2 border-lime-400 object-cover shadow-[0_0_35px_#84cc1644]"/><h2 className="mt-4 text-center text-2xl font-black">{c.name}</h2><p className="text-center text-sm text-lime-300">{c.episode.length} episode appearances</p><PortalLink to={`/characters/${c.id}`} className="mt-2 block text-center text-sm text-cyan-300 underline">View dossier</PortalLink></> : <p className="flex h-full items-center justify-center text-slate-400">Awaiting specimen {i ? "B" : "A"}...</p>}</div>)}</div>{left && right && <div className="mt-8 overflow-hidden rounded-2xl border border-lime-400/30 bg-[#09241e]/95"><h3 className="border-b border-white/10 p-5 text-xl font-black text-lime-400">COMPARATIVE ANALYSIS</h3>{fields.map(([label,key]) => <div key={key} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-white/10 p-4 text-center text-sm"><span className="break-words">{show(left,key)}</span><span className="text-xs font-bold uppercase text-lime-400">{label}</span><span className="break-words">{show(right,key)}</span></div>)}<div className="grid grid-cols-[1fr_auto_1fr] gap-2 p-4 text-center"><span>{left.episode.length}</span><span className="text-xs font-bold text-lime-400">EPISODES</span><span>{right.episode.length}</span></div></div>}</main>;
}
