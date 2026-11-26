import { apiFetch } from "../services/api";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Globe2,
  Dna,
  UserRound,
  Clapperboard,
  Activity,
  RefreshCw,
} from "lucide-react";

import PortalLink from "../components/PortalLink";


function getLocationId(url) {
  if (!url) return null;
  return url.split("/").pop();
}

export default function CharacterDetail() {
  const { id } = useParams();

  const [character, setCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    // Related episode IDs come from the selected character API response.
    const controller = new AbortController();

    async function loadCharacter() {
      setLoading(true);
      setError("");
      setCharacter(null);
      setEpisodes([]);

      try {
        const response = await apiFetch(
          `/character/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Character not found."
              : "Failed to load character data."
          );
        }

        const data = await response.json();

        if (controller.signal.aborted) return;

        setCharacter(data);

        const episodeIds = data.episode.map((url) =>
          url.split("/").pop()
        );

        if (episodeIds.length > 0) {
          const episodeResponse = await apiFetch(
            `/episode/${episodeIds.join(",")}`,
            { signal: controller.signal }
          );

          if (!episodeResponse.ok) {
            throw new Error("Failed to load episode data.");
          }

          const episodeData = await episodeResponse.json();

          if (!controller.signal.aborted) {
            setEpisodes(
              Array.isArray(episodeData)
                ? episodeData
                : [episodeData]
            );
          }
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCharacter();

    return () => controller.abort();
  }, [id, retry]);

  if (loading) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#071411] px-6 text-center">
        <RefreshCw
          size={42}
          className="mb-6 animate-spin text-lime-400"
        />

        <p className="font-mono text-sm tracking-[0.25em] text-lime-400">
          SCANNING CHARACTER DATABASE...
        </p>
      </main>
    );
  }

  if (error || !character) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center gap-6 bg-[#071411] px-6 text-center text-white">
        <h1 className="text-3xl font-black text-red-400">
          CHARACTER SCAN FAILED
        </h1>

        <p className="text-slate-400">
          {error || "Character not found."}
        </p>

        <button
          type="button"
          onClick={() => setRetry((value) => value + 1)}
          className="rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
        >
          RETRY SCAN
        </button>

        <PortalLink
          to="/characters"
          className="text-lime-400"
        >
          BACK TO CHARACTERS
        </PortalLink>
      </main>
    );
  }

  const originId = getLocationId(character.origin?.url);
  const locationId = getLocationId(character.location?.url);

  const details = [
    {
      label: "STATUS",
      value: character.status,
      Icon: Activity,
    },
    {
      label: "SPECIES",
      value: character.species,
      Icon: Dna,
    },
    {
      label: "GENDER",
      value: character.gender,
      Icon: UserRound,
    },
    {
      label: "TYPE",
      value: character.type || "Unknown",
      Icon: Globe2,
    },
  ];

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-transparent px-5 py-14 text-white sm:px-6">

      <div className="relative z-10">
      <div className="pointer-events-none absolute left-0 top-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">

        <PortalLink
          to="/characters"
          className="mb-10 inline-flex items-center gap-3 font-mono text-sm text-lime-400 transition hover:text-lime-300"
        >
          <ArrowLeft size={19} />
          BACK TO CHARACTER ARCHIVES
        </PortalLink>

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">

          
          <div>
            <div className="pv-holo-card group relative overflow-hidden rounded-3xl border border-lime-400/30 bg-[#0e2925] shadow-[0_0_60px_rgba(132,204,22,0.08)]">
              <img
                src={character.image}
                alt={character.name}
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pv-holo-scan pointer-events-none absolute inset-0" aria-hidden="true"/>
              <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-lime-400/40 bg-[#071411]/80 px-3 py-2 font-mono text-[10px] tracking-widest text-lime-300">SUBJECT SCAN / #{String(character.id).padStart(4,"0")}</div>
              <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-cyan-300/40 bg-[#071411]/80 px-3 py-2 font-mono text-xs text-cyan-200">{character.status?.toUpperCase()}</div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#0e2925] p-5">
              <p className="font-mono text-xs tracking-[0.25em] text-lime-400">
                INTERDIMENSIONAL ID
              </p>

              <p className="mt-2 text-2xl font-black">
                #{String(character.id).padStart(4, "0")}
              </p>
            </div>
          </div>

          
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.3em] text-lime-400">
              GALACTIC CITIZEN DATABASE
            </p>

            <h1 className="mb-8 text-4xl font-black tracking-tight sm:text-6xl">
              {character.name}
            </h1>

            <div className="grid gap-4 sm:grid-cols-2">
              {details.map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-[#0e2925] p-5"
                >
                  <Icon
                    size={23}
                    className="mb-4 text-lime-400"
                  />

                  <p className="font-mono text-xs tracking-widest text-slate-400">
                    {label}
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0e2925] p-6">
              <div className="mb-3 flex items-center gap-3 text-lime-400">
                <Globe2 size={22} />
                <span className="font-mono text-xs tracking-widest">
                  ORIGIN DIMENSION
                </span>
              </div>

              {originId ? (
                <PortalLink
                  to={`/locations/${originId}`}
                  className="text-xl font-bold transition hover:text-lime-400"
                >
                  {character.origin.name} ↗
                </PortalLink>
              ) : (
                <p className="text-xl font-bold">
                  {character.origin?.name || "Unknown"}
                </p>
              )}
            </div>

            
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#0e2925] p-6">
              <div className="mb-3 flex items-center gap-3 text-lime-400">
                <MapPin size={22} />
                <span className="font-mono text-xs tracking-widest">
                  LAST KNOWN LOCATION
                </span>
              </div>

              {locationId ? (
                <PortalLink
                  to={`/locations/${locationId}`}
                  className="text-xl font-bold transition hover:text-lime-400"
                >
                  {character.location.name} ↗
                </PortalLink>
              ) : (
                <p className="text-xl font-bold">
                  {character.location?.name || "Unknown"}
                </p>
              )}
            </div>
          </div>
        </div>

        
        <section className="mt-20">
          <div className="mb-8 flex items-center gap-4">
            <Clapperboard size={30} className="text-lime-400" />

            <div>
              <p className="font-mono text-xs tracking-widest text-lime-400">
                EPISODE RECORDS
              </p>

              <h2 className="mt-2 text-3xl font-black">
                CHARACTER APPEARANCES
              </h2>
            </div>
          </div>

          <p className="mb-8 text-slate-400">
            Appeared in {character.episode.length} episodes.
          </p>

          {episodes.length === 0 ? (
            <p className="text-slate-400">
              No episode information available.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {episodes.map((episode) => (
                <PortalLink
                  key={episode.id}
                  to={`/episodes/${episode.id}`}
                  className="group rounded-2xl border border-white/10 bg-[#0e2925] p-6 transition hover:-translate-y-1 hover:border-lime-400/50"
                >
                  <p className="font-mono text-xs text-lime-400">
                    {episode.episode}
                  </p>

                  <h3 className="mt-3 text-lg font-bold transition group-hover:text-lime-400">
                    {episode.name}
                  </h3>

                  <p className="mt-3 text-sm text-slate-400">
                    {episode.air_date}
                  </p>
                </PortalLink>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
    </main>
  );
}
