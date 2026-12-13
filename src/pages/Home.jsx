import QuantumCommandCenter from "../components/QuantumCommandCenter";
import CommandDashboard from "../components/CommandDashboard";
import PortalLaunch from "../components/PortalLaunch";
import { apiFetch } from "../services/api";
import FloatingPlanets from "../components/FloatingPlanets";

import GalaxyRadar from "../components/GalaxyRadar";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Clapperboard,
  Compass,
  Globe2,
  Radio,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

import Portal from "../components/Portal";
import { usePortal } from "../components/PortalProvider";


const destinations = [
  {
    id: "01",
    title: "CHARACTER DATABASE",
    category: "BIOLOGICAL ARCHIVE",
    description:
      "Identify alternate Ricks, alien species and mysterious lifeforms across the multiverse.",
    path: "/characters",
    Icon: Users,
    color: "lime",
  },
  {
    id: "02",
    title: "EPISODE ARCHIVES",
    category: "TRANSMISSION LOGS",
    description:
      "Explore recorded adventures, season timelines and classified interdimensional incidents.",
    path: "/episodes",
    Icon: Clapperboard,
    color: "cyan",
  },
  {
    id: "03",
    title: "DIMENSION EXPLORER",
    category: "SPATIAL COORDINATES",
    description:
      "Navigate unknown planets, alternate realities and strange locations beyond Earth.",
    path: "/locations",
    Icon: Globe2,
    color: "violet",
  },
];

const accentClasses = {
  lime: {
    text: "text-lime-400",
    border: "hover:border-lime-400/60",
    icon: "border-lime-400/25 bg-lime-400/10 text-lime-400",
  },
  cyan: {
    text: "text-cyan-400",
    border: "hover:border-cyan-400/60",
    icon: "border-cyan-400/25 bg-cyan-400/10 text-cyan-400",
  },
  violet: {
    text: "text-violet-400",
    border: "hover:border-violet-400/60",
    icon: "border-violet-400/25 bg-violet-400/10 text-violet-400",
  },
};

export default function Home() {
  const { travelTo } = usePortal();

  const [stats, setStats] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [randomLoading, setRandomLoading] = useState(false);

  useEffect(() => {
    // Fetch live totals from all three public API collections.
    const controller = new AbortController();

    async function loadHomeData() {
      try {
        setLoading(true);
        setError("");

        const urls = [
          "/character",
          "/episode",
          "/location",
        ];

        const responses = await Promise.all(
          urls.map((url) =>
            apiFetch(url, { signal: controller.signal })
          )
        );

        if (responses.some((response) => !response.ok)) {
          throw new Error("Multiverse database connection failed.");
        }

        const [characterData, episodeData, locationData] =
          await Promise.all(
            responses.map((response) => response.json())
          );

        if (controller.signal.aborted) return;

        setStats({
          characters: characterData.info.count,
          episodes: episodeData.info.count,
          locations: locationData.info.count,
        });

        setCharacters(characterData.results.slice(0, 8));
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message || "Unable to load data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadHomeData();

    return () => {
      controller.abort();
    };
  }, []);

  async function openRandomPortal() {
    if (randomLoading) return;

    try {
      setRandomLoading(true);
      setError("");

      const response = await apiFetch("/character");

      if (!response.ok) {
        throw new Error("Portal connection failed.");
      }

      const data = await response.json();
      const count = data.info?.count;

      if (!count) {
        throw new Error("No destinations available.");
      }

      const randomId = Math.floor(Math.random() * count) + 1;

      travelTo(`/characters/${randomId}`);
    } catch (err) {
      setError(err.message || "Portal connection failed.");
    } finally {
      setRandomLoading(false);
    }
  }

  const statsItems = [
    {
      label: "LIFE FORMS",
      value: stats?.characters,
      Icon: Users,
      code: "BIO-001",
    },
    {
      label: "EPISODE RECORDS",
      value: stats?.episodes,
      Icon: Clapperboard,
      code: "LOG-002",
    },
    {
      label: "KNOWN DIMENSIONS",
      value: stats?.locations,
      Icon: Globe2,
      code: "DIM-003",
    },
  ];

  return (
    <main className="portalverse-home relative isolate overflow-hidden bg-transparent text-white">
      <QuantumCommandCenter />


      

      <section className="z-10 garage-atmosphere portalverse-hero relative isolate overflow-hidden border-b border-lime-400/10">

        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-95"
          style={{
            backgroundImage: "url('/images/wallpaper.jpg')",
          }}
        />

        
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071411]/75 via-[#071411]/45 to-[#071411]/20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden opacity-75"><FloatingPlanets count={9} /></div>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_40%,rgba(132,204,22,0.15),transparent_45%)]" />

        <div className="multiverse-stars pointer-events-none" />




<div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        
        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="pointer-events-none absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-lime-400/10 blur-[140px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-6 lg:pt-12">

          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-lime-400/30 bg-lime-400/10">
                <Atom size={19} className="text-lime-400" />
              </div>

              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-lime-400">
                  INTERDIMENSIONAL CONTROL CENTER
                </p>

                <p className="mt-1 font-mono text-[10px] text-slate-500">
                  CENTRAL COMMAND / SECTOR C-137
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-lime-400/20 bg-[#102e29]/80 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime-400 shadow-[0_0_12px_#a3e635]" />
              <span className="font-mono text-[10px] font-bold tracking-widest text-lime-300">
                SYSTEM ONLINE
              </span>
            </div>

          </div>

          
          <div className="grid items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-16">

            
            <div className="relative z-20">

              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-400/25 bg-cyan-400/5 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-cyan-300">
                <Radio size={14} className="animate-pulse" />
                TRANSMISSION FROM DIMENSION C-137
              </div>

              <p className="mb-4 font-mono text-xs font-bold tracking-[0.35em] text-lime-400">
                EXPLORE BEYOND EXISTENCE
              </p>

              <h1 className="max-w-xl text-5xl font-black leading-[0.98] tracking-tighter sm:text-6xl lg:text-[76px]">

                REALITY
                <br />
                IS{" "}
                <span
                  className="text-lime-400"
                  style={{
                    textShadow: "0 0 35px rgba(163,230,53,0.25)",
                  }}
                >
                  OVER
                </span>
                <br />
                RATED<span className="text-lime-400">.</span>

              </h1>

              <div className="mt-8 h-[2px] w-24 bg-gradient-to-r from-lime-400 to-transparent" />

              <p className="mt-7 max-w-lg text-base leading-8 text-slate-300">
                The universe you know is only the beginning.
                Access classified character records, explore
                unknown dimensions and decode every adventure
                from the Rick and Morty multiverse.
              </p>

              
              <div className="mt-9 flex flex-wrap gap-4">

                <button
                  type="button"
                  onClick={() => travelTo("/characters")}
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-lime-400 px-6 py-4 text-sm font-black text-[#07110a] shadow-[0_0_30px_rgba(163,230,53,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-lime-300 hover:shadow-[0_0_45px_rgba(163,230,53,0.4)]"
                >
                  INITIATE EXPLORATION
                  <ArrowRight
                    size={19}
                    className="transition group-hover:translate-x-1"
                  />
                </button>

                <button
                  type="button"
                  onClick={openRandomPortal}
                  disabled={randomLoading}
                  className="inline-flex items-center justify-center gap-3 rounded-xl border border-lime-400/40 bg-[#0b2722]/80 px-6 py-4 text-sm font-bold text-lime-300 backdrop-blur-xl transition hover:border-lime-400 hover:bg-lime-400/10 disabled:opacity-50"
                >
                  <RefreshCw
                    size={18}
                    className={randomLoading ? "animate-spin" : ""}
                  />
                  RANDOM PORTAL
                </button>

              </div>

              
              <div className="mt-10 grid max-w-lg grid-cols-2 gap-3">

                <div className="rounded-xl border border-white/10 bg-[#10342e]/80 p-4 backdrop-blur-lg">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] text-slate-400">
                    <ShieldCheck size={14} className="text-lime-400" />
                    CONNECTION
                  </div>
                  <p className="font-mono text-sm font-bold text-lime-400">
                    ESTABLISHED
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#10342e]/80 p-4 backdrop-blur-lg">
                  <div className="mb-3 flex items-center gap-2 font-mono text-[10px] text-slate-400">
                    <Activity size={14} className="text-cyan-400" />
                    DATA NETWORK
                  </div>
                  <p className="font-mono text-sm font-bold text-cyan-300">
                    {loading ? "CONNECTING" : stats ? "CONNECTED" : "OFFLINE"}
                  </p>
                </div>

              </div>

            </div>

            
            <div className="relative z-10">

              <div className="relative overflow-hidden rounded-[28px] border border-lime-400/20 bg-[#09231e]/65 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">

                
                <div className="flex items-center justify-between gap-3 border-b border-lime-400/15 bg-[#11362f]/80 px-4 py-4 sm:px-6">

                  <div className="flex items-center gap-3">
                    <ScanSearch size={18} className="text-lime-400" />
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-lime-300">
                        PORTAL SCANNER
                      </p>
                      <p className="mt-1 font-mono text-[9px] text-slate-500">
                        ACTIVE DIMENSIONAL GATEWAY
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-lime-400" />
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <span className="h-2 w-2 rounded-full bg-slate-600" />
                  </div>

                </div>

                
                <div className="relative flex min-h-[370px] items-center justify-center overflow-hidden sm:min-h-[470px]">

                  <div className="pointer-events-none absolute h-[260px] w-[260px] rounded-full bg-lime-400/15 blur-[85px] sm:h-[370px] sm:w-[370px]" />

                  <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-lime-400/10 sm:h-[430px] sm:w-[430px]" />

                  <div className="pointer-events-none absolute h-[270px] w-[270px] rounded-full border border-dashed border-cyan-400/15 sm:h-[390px] sm:w-[390px]" />

                  
                  <div className="pointer-events-none absolute left-4 top-5 z-20 font-mono text-[9px] leading-5 text-cyan-300/80">
                    SCAN: ACTIVE
                    <br />
                    TARGET: C-137
                  </div>

                  <div className="pointer-events-none absolute right-4 top-5 z-20 text-right font-mono text-[9px] leading-5 text-lime-300/80">
                    GATEWAY 001
                    <br />
                    ACCESS READY
                  </div>

                  
                  <div className="relative z-10 flex items-center justify-center">
                    <Portal
                      onClick={() => travelTo("/characters")}
                    />
                  </div>

                  <div className="pointer-events-none absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-lime-400/20 bg-[#09231e]/85 px-4 py-2 font-mono text-[10px] tracking-widest text-lime-300">
                    ENTER THE PORTAL
                  </div>

                </div>

                
                <div className="grid grid-cols-3 gap-2 border-t border-lime-400/15 bg-[#11362f]/80 px-4 py-4 text-center">

                  <div>
                    <p className="font-mono text-[9px] text-slate-500">
                      DIMENSION
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold text-lime-300">
                      C-137
                    </p>
                  </div>

                  <div className="border-x border-white/10">
                    <p className="font-mono text-[9px] text-slate-500">
                      GATEWAY
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold text-cyan-300">
                      ACTIVE
                    </p>
                  </div>

                  <div>
                    <p className="font-mono text-[9px] text-slate-500">
                      STATUS
                    </p>
                    <p className="mt-2 font-mono text-xs font-bold text-lime-300">
                      READY
                    </p>
                  </div>

                </div>

              </div>
            </div>

          </div>

          
          <div className="border-t border-white/10 pt-7">

            <div className="mb-5 flex items-center gap-3">
              <Activity size={16} className="text-lime-400" />
              <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-lime-400">
                LIVE DATABASE TELEMETRY
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">

              {statsItems.map((item) => {
                const Icon = item.Icon;

                return (
                  <div
                    key={item.code}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#10342e]/80 p-5 backdrop-blur-xl transition hover:border-lime-400/30"
                  >
                    <div className="rounded-xl border border-lime-400/20 bg-lime-400/10 p-3 text-lime-400">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-wider text-slate-400">
                        {item.label}
                      </p>

                      <p className="mt-1 text-2xl font-black text-white">
                        {loading
                          ? "..."
                          : item.value != null
                          ? item.value.toLocaleString()
                          : "—"}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </section>

      <div className="relative z-10 px-5 sm:px-6"><PortalLaunch onExplore={() => travelTo("/characters")} onRandom={openRandomPortal} busy={randomLoading}/></div>
      <CommandDashboard stats={stats} loading={loading} error={error}/>
      <GalaxyRadar />

      

      <section className="z-10 relative mx-auto max-w-7xl px-6 py-28">

        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <Compass size={18} className="text-lime-400" />
              <p className="font-mono text-xs tracking-[0.25em] text-lime-400">
                AVAILABLE DATABASES
              </p>
            </div>

            <h2 className="text-4xl font-black tracking-tight sm:text-5xl">
              SELECT YOUR
              <br />
              <span className="text-lime-400">
                DESTINATION.
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-7 text-slate-400">
              Access the archives of the multiverse.
              Every database unlocks another part of reality.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0e2925] px-5 py-4 font-mono text-xs text-slate-400">
            <span className="text-lime-400">03</span>
            {" "}ARCHIVES AVAILABLE
          </div>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {destinations.map((destination) => {
            const Icon = destination.Icon;
            const accent = accentClasses[destination.color];

            return (
              <button
                key={destination.id}
                type="button"
                onClick={() => travelTo(destination.path)}
                className={`group relative flex min-h-[340px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e2925] p-8 text-left transition duration-300 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.3)] ${accent.border}`}
              >

                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/[0.025] blur-3xl" />

                <div className="relative mb-10 flex items-start justify-between">

                  <div className={`rounded-2xl border p-5 ${accent.icon}`}>
                    <Icon size={32} />
                  </div>

                  <span className="font-mono text-xs text-slate-500">
                    {destination.id} / 03
                  </span>

                </div>

                <p className={`mb-3 font-mono text-[10px] tracking-[0.2em] ${accent.text}`}>
                  {destination.category}
                </p>

                <h3 className="text-xl font-black leading-tight">
                  {destination.title}
                </h3>

                <p className="mt-5 leading-7 text-slate-400">
                  {destination.description}
                </p>

                <div className={`mt-auto flex items-center justify-between border-t border-white/10 pt-6 font-mono text-xs font-bold tracking-widest ${accent.text}`}>
                  ACCESS DATABASE
                  <ArrowUpRight
                    size={21}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

              </button>
            );
          })}

        </div>
      </section>

      

      <section className="z-10 border-y border-white/10 bg-[#0b2420] py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

            <div>
              <div className="mb-5 flex items-center gap-3">
                <ScanSearch size={18} className="text-lime-400" />
                <p className="font-mono text-xs tracking-[0.25em] text-lime-400">
                  BIOLOGICAL SCANNER
                </p>
              </div>

              <h2 className="text-4xl font-black sm:text-5xl">
                IDENTIFIED{" "}
                <span className="text-lime-400">
                  LIFE FORMS.
                </span>
              </h2>

              <p className="mt-5 text-slate-400">
                Recently detected subjects from the interdimensional database.
              </p>
            </div>

            <button
              type="button"
              onClick={() => travelTo("/characters")}
              className="group flex items-center gap-2 font-bold text-lime-400"
            >
              VIEW ALL CHARACTERS
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </button>

          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl bg-white/5"
                />
              ))}
            </div>
          ) : characters.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {characters.map((character) => (
                <button
                  key={character.id}
                  type="button"
                  onClick={() =>
                    travelTo(`/characters/${character.id}`)
                  }
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0e2925] text-left transition duration-300 hover:-translate-y-2 hover:border-lime-400/50"
                >

                  <div className="relative overflow-hidden">

                    <img
                      src={character.image}
                      alt={character.name}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e2925]/60 to-transparent" />

                    <div className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/75 px-3 py-2 font-mono text-xs backdrop-blur-md">
                      SUBJECT #{String(character.id).padStart(3, "0")}
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="absolute bottom-4 right-4 text-lime-400 opacity-0 transition group-hover:opacity-100"
                    />

                  </div>

                  <div className="p-5">

                    <h3 className="truncate text-lg font-black transition group-hover:text-lime-400">
                      {character.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {character.species}
                    </p>

                    <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-slate-300">

                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          character.status === "Alive"
                            ? "bg-lime-400"
                            : character.status === "Dead"
                            ? "bg-red-500"
                            : "bg-slate-500"
                        }`}
                      />

                      {character.status}

                    </div>

                  </div>

                </button>
              ))}

            </div>
          ) : (
            <p className="text-slate-400">
              Character data is currently unavailable.
            </p>
          )}

        </div>
      </section>

      

      <section className="z-10 relative overflow-hidden py-32">

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400/10 blur-[110px]" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">

          <div className="mb-8 inline-flex rounded-full border border-lime-400/30 bg-lime-400/10 p-5 text-lime-400">
            <Compass size={35} />
          </div>

          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-lime-400">
            UNKNOWN DESTINATION DETECTED
          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-6xl">
            ONE UNIVERSE
            <br />
            IS{" "}
            <span className="text-lime-400">
              NEVER ENOUGH.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-slate-400">
            Infinite realities are waiting.
            Your next discovery is only one portal away.
          </p>

          <button
            type="button"
            onClick={openRandomPortal}
            disabled={randomLoading}
            className="group mx-auto mt-10 inline-flex items-center gap-3 rounded-xl bg-lime-400 px-8 py-4 font-black text-black shadow-[0_0_30px_rgba(163,230,53,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-lime-300 disabled:opacity-50"
          >
            <Zap size={20} />
            {randomLoading
              ? "OPENING PORTAL..."
              : "OPEN RANDOM PORTAL"}
            <ArrowRight
              size={19}
              className="transition group-hover:translate-x-1"
            />
          </button>

        </div>
      </section>

      

      <section className="z-10 border-t border-white/10 bg-[#0b2420] py-8">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6">

          <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
            <ScanSearch size={17} className="text-lime-400" />
            MULTIVERSE EXPLORER / CONTROL SYSTEM
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-lime-400">
            <Sparkles size={15} />
            POWERED BY RICK AND MORTY API
          </div>

        </div>
      </section>

      

      {error && (
        <div
          role="alert"
          className="fixed bottom-6 right-6 z-[100] max-w-sm rounded-xl border border-red-400/30 bg-red-950 p-5 text-sm text-white shadow-2xl"
        >
          <p className="font-bold">
            Portal connection error
          </p>

          <p className="mt-2 text-red-200">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setError("")}
            className="mt-3 text-xs font-bold text-red-300 underline"
          >
            DISMISS
          </button>
        </div>
      )}

    </main>
  );
}
