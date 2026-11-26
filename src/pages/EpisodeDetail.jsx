import { apiFetch } from "../services/api";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Users,
  Clapperboard,
  RefreshCw,
} from "lucide-react";
import PortalLink from "../components/PortalLink";


export default function EpisodeDetail() {
  const { id } = useParams();

  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    // Load the selected episode and its related cast from the API.
    const controller = new AbortController();

    async function loadEpisode() {
      setLoading(true);
      setError("");
      setEpisode(null);
      setCharacters([]);

      try {
        const response = await apiFetch(
          `/episode/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Episode not found."
              : "Failed to load episode."
          );
        }

        const data = await response.json();

        if (controller.signal.aborted) return;
        setEpisode(data);

        const ids = data.characters.map((url) =>
          url.split("/").pop()
        );

        if (ids.length > 0) {
          const castResponse = await apiFetch(
            `/character/${ids.join(",")}`,
            { signal: controller.signal }
          );

          if (!castResponse.ok) {
            throw new Error("Failed to load episode cast.");
          }

          const cast = await castResponse.json();

          if (!controller.signal.aborted) {
            setCharacters(Array.isArray(cast) ? cast : [cast]);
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

    loadEpisode();

    return () => controller.abort();
  }, [id, retry]);

  if (loading) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#0a211d] text-lime-400">
        <Clapperboard size={44} className="mb-6 animate-pulse" />
        <p className="font-mono tracking-widest">
          LOADING EPISODE RECORD...
        </p>
      </main>
    );
  }

  if (error || !episode) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center gap-5 bg-[#0a211d] px-6 text-center text-white">
        <h1 className="text-3xl font-black text-red-400">
          BROADCAST UNAVAILABLE
        </h1>
        <p className="text-slate-400">{error || "Unknown episode"}</p>
        <button
          onClick={() => setRetry((n) => n + 1)}
          className="flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
        >
          <RefreshCw size={18} /> RETRY
        </button>
        <PortalLink to="/episodes" className="text-lime-400">
          BACK TO EPISODES
        </PortalLink>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a211d] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <PortalLink
          to="/episodes"
          className="mb-10 inline-flex items-center gap-3 text-lime-400"
        >
          <ArrowLeft size={20} />
          BACK TO EPISODE ARCHIVES
        </PortalLink>

        <section className="relative overflow-hidden rounded-3xl border border-lime-400/20 bg-[#0e2925] p-8 sm:p-12">
          <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-lime-400/10 blur-[90px]" />

          <div className="relative">
            <p className="mb-5 font-mono text-xs tracking-[0.3em] text-lime-400">
              INTERDIMENSIONAL BROADCAST #{episode.id}
            </p>

            <h1 className="mb-10 text-4xl font-black sm:text-6xl">
              {episode.name}
            </h1>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Clapperboard className="mb-4 text-lime-400" />
                <p className="text-xs tracking-widest text-slate-400">
                  EPISODE CODE
                </p>
                <p className="mt-2 text-xl font-bold">
                  {episode.episode}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <CalendarDays className="mb-4 text-lime-400" />
                <p className="text-xs tracking-widest text-slate-400">
                  AIR DATE
                </p>
                <p className="mt-2 text-xl font-bold">
                  {episode.air_date}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <Users className="mb-4 text-lime-400" />
                <p className="text-xs tracking-widest text-slate-400">
                  FEATURED CHARACTERS
                </p>
                <p className="mt-2 text-xl font-bold">
                  {episode.characters.length}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-lime-400">
            CAST DATABASE
          </p>

          <h2 className="mb-8 text-3xl font-black">
            FEATURED CHARACTERS
          </h2>

          {characters.length === 0 ? (
            <p className="text-slate-400">
              No characters recorded for this episode.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {characters.map((character) => (
                <PortalLink
                  key={character.id}
                  to={`/characters/${character.id}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0e2925] transition hover:-translate-y-1 hover:border-lime-400/50"
                >
                  <div className="overflow-hidden">
                    <img
                      src={character.image}
                      alt={character.name}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold group-hover:text-lime-400">
                      {character.name}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400">
                      {character.species} · {character.status}
                    </p>
                  </div>
                </PortalLink>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
