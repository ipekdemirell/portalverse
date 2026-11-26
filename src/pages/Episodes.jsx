import EpisodeTimeline from "../components/EpisodeTimeline";
import { apiFetch } from "../services/api";

import { useEffect, useState } from "react";
import {
  Search,
  Clapperboard,
  CalendarDays,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import PortalLink from "../components/PortalLink";


export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [search, setSearch] = useState("");
  const [season, setSeason] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(0);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    // Cancel obsolete searches when filters or pages change.
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();
        params.set("page", String(page));

        if (search.trim()) {
          params.set("name", search.trim());
        }

        if (season) {
          params.set("episode", `S${season}`);
        }

        const response = await apiFetch(
          `/episode?${params.toString()}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          if (!controller.signal.aborted) {
            setEpisodes([]);
            setPages(0);
            setCount(0);
          }
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load episodes.");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setEpisodes(data.results ?? []);
          setPages(data.info?.pages ?? 0);
          setCount(data.info?.count ?? 0);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setEpisodes([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, season, page, retry]);

  function changePage(next) {
    if (next < 1 || next > pages) return;
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="relative min-h-screen bg-transparent px-5 py-16 text-white sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(132,204,22,0.1),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-lime-400">
            INTERDIMENSIONAL BROADCAST SYSTEM
          </p>

          <h1 className="text-4xl font-black sm:text-6xl">
            EPISODE <span className="text-lime-400">ARCHIVES.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-slate-400">
            Explore every recorded adventure across the multiverse.
            Search episodes, select a season, and discover their casts.
          </p>
        </div>

        <section className="mb-10 grid gap-4 rounded-3xl border border-white/10 bg-[#0e2925] p-6 md:grid-cols-[2fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search episodes</span>
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search episode name..."
              className="w-full rounded-xl border border-white/10 bg-[#0a211d] py-4 pl-12 pr-4 text-white outline-none focus:border-lime-400"
            />
          </label>

          <label>
            <span className="sr-only">Select season</span>
            <select
              value={season}
              onChange={(e) => {
                setSeason(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-xl border border-white/10 bg-[#0a211d] px-4 py-4 text-white outline-none focus:border-lime-400"
            >
              <option value="">All seasons</option>
              {Array.from({ length: 10 }, (_, i) => {
                const value = String(i + 1).padStart(2, "0");
                return (
                  <option key={value} value={value}>
                    Season {i + 1}
                  </option>
                );
              })}
            </select>
          </label>
        </section>

        <div className="mb-7 flex items-center justify-between gap-4">
          <p className="flex items-center gap-3 font-mono text-sm text-slate-400">
            <Clapperboard size={20} className="text-lime-400" />
            {loading ? "SCANNING BROADCASTS..." : `${count} EPISODES FOUND`}
          </p>

          {pages > 0 && !loading && (
            <span className="font-mono text-xs text-slate-400">
              PAGE {page} / {pages}
            </span>
          )}
        </div>

        {!loading && !error && <EpisodeTimeline episodes={episodes}/>}

        {loading && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/5"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div role="alert" className="rounded-2xl border border-red-400/30 bg-red-950/20 p-10 text-center">
            <p className="text-red-300">{error}</p>
            <button
              onClick={() => setRetry((n) => n + 1)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
            >
              <RefreshCw size={18} /> RETRY
            </button>
          </div>
        )}

        {!loading && !error && episodes.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#0e2925] p-12 text-center">
            <h2 className="text-2xl font-bold">NO EPISODES FOUND</h2>
            <p className="mt-3 text-slate-400">
              Try another search or season.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSeason("");
                setPage(1);
              }}
              className="mt-6 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}

        {!loading && !error && episodes.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {episodes.map((episode) => (
              <PortalLink
                key={episode.id}
                to={`/episodes/${episode.id}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#0e2925] p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400/50 hover:shadow-[0_0_35px_rgba(132,204,22,0.08)]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-lg bg-lime-400/10 px-3 py-2 font-mono text-xs font-bold text-lime-400">
                    {episode.episode}
                  </span>
                  <ArrowUpRight
                    size={22}
                    className="text-slate-500 transition group-hover:text-lime-400"
                  />
                </div>

                <h2 className="mb-5 text-2xl font-black transition group-hover:text-lime-400">
                  {episode.name}
                </h2>

                <div className="mt-auto space-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
                  <p className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {episode.air_date}
                  </p>
                  <p>
                    {episode.characters.length} characters featured
                  </p>
                </div>
              </PortalLink>
            ))}
          </div>
        )}

        {!loading && !error && pages > 1 && (
          <nav aria-label="Episode pagination" className="mt-14 flex items-center justify-center gap-4">
            <button
              disabled={page === 1}
              onClick={() => changePage(page - 1)}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e2925] px-5 py-3 disabled:opacity-30"
            >
              <ChevronLeft size={18} /> PREVIOUS
            </button>

            <span className="font-mono text-lime-400">
              {page} / {pages}
            </span>

            <button
              disabled={page === pages}
              onClick={() => changePage(page + 1)}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e2925] px-5 py-3 disabled:opacity-30"
            >
              NEXT <ChevronRight size={18} />
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}
