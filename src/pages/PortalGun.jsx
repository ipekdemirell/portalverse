import { useEffect, useState } from "react";
import { Compass, RefreshCw, Radio, Users } from "lucide-react";
import { getJson } from "../services/api";
import { useDiscovery } from "../context/DiscoveryContext";
import PortalLink from "../components/PortalLink";

export default function PortalGun() {
  const [destination, setDestination] = useState(null);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { record } = useDiscovery();
  useEffect(() => { document.title = "Portal Gun | Portalverse"; }, []);
  async function travel() {
    setLoading(true); setError(""); setDestination(null); setResidents([]);
    try {
      const info = await getJson("/location");
      const id = 1 + Math.floor(Math.random() * info.info.count);
      const place = await getJson(`/location/${id}`);
      const ids = place.residents.slice(0, 8).map(url => url.split("/").pop());
      const people = ids.length ? await getJson(`/character/${ids.join(",")}`) : [];
      setDestination(place); setResidents(Array.isArray(people) ? people : [people]);
      record("locations", place.id);
    } catch (err) { setError(err.message || "Portal signal lost."); }
    finally { setLoading(false); }
  }
  return <main className="mx-auto min-h-[80vh] max-w-6xl px-5 py-14 text-white">
    <div className="text-center"><span className="text-xs font-bold tracking-[.35em] text-lime-400">INTERDIMENSIONAL TRANSPORT SYSTEM</span><h1 className="mt-4 text-5xl font-black md:text-7xl">PORTAL <span className="text-lime-400">GUN</span></h1><p className="mx-auto mt-4 max-w-xl text-slate-300">Fire the portal gun to discover a random location from the live multiverse database.</p></div>
    <div className="mx-auto my-10 flex h-64 w-64 items-center justify-center rounded-full border-8 border-lime-400/70 bg-[radial-gradient(circle,#b9ff7c_0%,#65c82a_18%,#167b46_45%,#05291e_72%)] shadow-[0_0_90px_#84cc1655] md:h-80 md:w-80"><div className={`h-44 w-44 rounded-full border-[14px] border-dashed border-lime-200/70 shadow-[0_0_60px_#a3e635] ${loading ? "animate-spin" : "animate-[spin_12s_linear_infinite]"}`} /></div>
    <div className="text-center"><button onClick={travel} disabled={loading} className="rounded-2xl bg-lime-400 px-9 py-4 font-black text-black transition hover:scale-105 hover:bg-lime-300 disabled:opacity-60">{loading ? "CALIBRATING PORTAL..." : "FIRE PORTAL GUN"}</button>{error && <p role="alert" className="mt-4 text-rose-300">{error} <button onClick={travel} className="underline">Retry</button></p>}</div>
    {destination && <section className="mt-12 rounded-3xl border border-lime-400/30 bg-[#09251f]/90 p-6 md:p-9"><div className="flex flex-wrap items-center gap-3 text-lime-400"><Compass/> DESTINATION LOCKED <span className="ml-auto text-xs text-slate-400">DIMENSION #{destination.id}</span></div><h2 className="mt-4 text-3xl font-black">{destination.name}</h2><p className="mt-2 text-slate-300">{destination.type} · {destination.dimension}</p><PortalLink to={`/locations/${destination.id}`} className="mt-5 inline-block text-lime-300 underline">Open location dossier →</PortalLink><h3 className="mt-8 flex items-center gap-2 font-bold"><Users size={18}/> Resident signals ({destination.residents.length})</h3>{residents.length ? <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">{residents.map(person => <PortalLink key={person.id} to={`/characters/${person.id}`} className="overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-lime-400"><img src={person.image} alt={person.name} loading="lazy" className="aspect-square w-full object-cover"/><div className="p-2 text-sm font-semibold">{person.name}</div></PortalLink>)}</div> : <p className="mt-3 text-slate-400">No resident signals detected.</p>}</section>}
  </main>;
}
