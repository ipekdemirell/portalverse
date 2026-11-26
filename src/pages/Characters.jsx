import { apiFetch } from "../services/api";

import { useEffect, useState } from "react";
import {
  Search,
  Users,
  Filter,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
  Radio,
  ArrowUpRight,
} from "lucide-react";

import PortalLink from "../components/PortalLink";


export default function Characters() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [species, setSpecies] = useState("");
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(0);
  const [totalCharacters, setTotalCharacters] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    // Cancel obsolete searches when filters or pages change.
    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        params.set("page", page);

        if (search.trim()) {
          params.set("name", search.trim());
        }

        if (status) {
          params.set("status", status);
        }

        if (species) {
          params.set("species", species);
        }

        const response = await apiFetch(
          `/character?${params.toString()}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          if (!controller.signal.aborted) {
            setCharacters([]);
            setTotalPages(0);
            setTotalCharacters(0);
          }
          return;
        }

        if (!response.ok) {
          throw new Error(
            "Failed to connect to the character database."
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setCharacters(data.results || []);
          setTotalPages(data.info?.pages || 0);
          setTotalCharacters(data.info?.count || 0);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setCharacters([]);
          setTotalPages(0);
          setTotalCharacters(0);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, status, species, page, retryCount]);

  function updateSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function updateStatus(value) {
    setStatus(value);
    setPage(1);
  }

  function updateSpecies(value) {
    setSpecies(value);
    setPage(1);
  }

  function resetFilters() {
    setSearch("");
    setStatus("");
    setSpecies("");
    setPage(1);
  }

  function changePage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) {
      return;
    }

    setPage(nextPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const hasFilters = Boolean(search || status || species);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_15%,rgba(132,204,22,0.09),transparent_40%)]" />
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-cyan-500/5 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:py-20">

        
        <div className="mb-12">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 font-mono text-xs tracking-widest text-lime-400">
            <Radio size={15} className="animate-pulse" />
            MULTIVERSE DATABASE ONLINE
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            CHARACTER{" "}
            <span className="text-lime-400">
              ARCHIVES.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Search the multiverse, identify mysterious lifeforms,
            and investigate alternate versions of your favorite
            characters.
          </p>
        </div>

        
        <section className="mb-10 rounded-3xl border border-white/10 bg-[#0e2925]/90 p-5 shadow-xl sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <Filter size={19} className="text-lime-400" />
            <h2 className="font-mono text-sm font-bold tracking-widest">
              INTERDIMENSIONAL SCANNER
            </h2>
          </div>

          <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
            
            <label className="relative block">
              <span className="sr-only">
                Search characters by name
              </span>

              <Search
                size={20}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  updateSearch(event.target.value)
                }
                placeholder="Search character name..."
                className="w-full rounded-xl border border-white/10 bg-[#0a211d] py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-lime-400"
              />
            </label>

            
            <label className="block">
              <span className="sr-only">
                Filter by status
              </span>

              <select
                value={status}
                onChange={(event) =>
                  updateStatus(event.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#0a211d] px-4 py-4 text-white outline-none focus:border-lime-400"
              >
                <option value="">All statuses</option>
                <option value="alive">Alive</option>
                <option value="dead">Dead</option>
                <option value="unknown">Unknown</option>
              </select>
            </label>

            
            <label className="block">
              <span className="sr-only">
                Filter by species
              </span>

              <select
                value={species}
                onChange={(event) =>
                  updateSpecies(event.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#0a211d] px-4 py-4 text-white outline-none focus:border-lime-400"
              >
                <option value="">All species</option>
                <option value="Human">Human</option>
                <option value="Alien">Alien</option>
                <option value="Robot">Robot</option>
                <option value="Humanoid">Humanoid</option>
                <option value="Animal">Animal</option>
                <option value="Mythological Creature">
                  Mythological Creature
                </option>
              </select>
            </label>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-lime-400 transition hover:text-lime-300"
            >
              <X size={16} />
              CLEAR ALL FILTERS
            </button>
          )}
        </section>

        
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Users size={21} className="text-lime-400" />

            <p className="font-mono text-sm text-slate-400">
              {loading
                ? "SCANNING DATABASE..."
                : `${totalCharacters.toLocaleString()} LIFE FORMS DETECTED`}
            </p>
          </div>

          {!loading && totalPages > 0 && (
            <p className="font-mono text-xs tracking-widest text-slate-500">
              PAGE {page} / {totalPages}
            </p>
          )}
        </div>

        
        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-400/30 bg-red-950/30 p-10 text-center"
          >
            <h2 className="text-xl font-bold text-red-300">
              CONNECTION FAILED
            </h2>

            <p className="mt-3 text-slate-300">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                setRetryCount((count) => count + 1)
              }
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
            >
              <RefreshCw size={17} />
              RETRY CONNECTION
            </button>
          </div>
        )}

        
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e2925]"
              >
                <div className="aspect-square animate-pulse bg-white/10" />
                <div className="space-y-3 p-5">
                  <div className="h-6 w-3/4 animate-pulse rounded bg-white/10" />
                  <div className="h-4 w-1/2 animate-pulse rounded bg-white/10" />
                  <div className="h-4 w-1/3 animate-pulse rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        
        {!loading && !error && characters.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-[#0e2925] px-6 py-20 text-center">
            <Search
              size={45}
              className="mx-auto mb-6 text-lime-400"
            />

            <h2 className="text-2xl font-black">
              NO LIFE FORMS FOUND
            </h2>

            <p className="mt-4 text-slate-400">
              No characters match your current search.
              Try another name or filter.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
            >
              RESET SCANNER
            </button>
          </div>
        )}

        
        {!loading && !error && characters.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {characters.map((character) => (
              <PortalLink
                key={character.id}
                to={`/characters/${character.id}`}
                className="portalverse-character-card group block overflow-hidden rounded-2xl border border-white/10 bg-[#0e2925] text-left transition duration-300 hover:-translate-y-2 hover:border-lime-400/50 hover:shadow-[0_0_40px_rgba(132,204,22,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-400"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={character.image}
                    alt={character.name}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/75 px-3 py-2 font-mono text-xs text-white backdrop-blur-md">
                    SUBJECT #{String(character.id).padStart(3, "0")}
                  </span>

                  <span className="absolute bottom-4 right-4 rounded-full bg-black/70 p-2 text-lime-400 opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="p-5">
                  <p className="mb-2 font-mono text-[10px] tracking-[0.2em] text-cyan-300">HOLOGRAPHIC ID / VERIFIED</p>
                  <h3 className="truncate text-xl font-black text-white transition group-hover:text-lime-400">
                    {character.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {character.species}
                    {character.type
                      ? ` · ${character.type}`
                      : ""}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-300">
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
                    </span>

                    <span className="font-mono text-xs text-lime-400">
                      VIEW PROFILE
                    </span>
                  </div>
                </div>
              </PortalLink>
            ))}
          </div>
        )}

        
        {!loading && !error && totalPages > 1 && (
          <nav
            aria-label="Character pages"
            className="mt-14 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => changePage(page - 1)}
              disabled={page === 1}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e2925] px-5 py-3 font-bold transition hover:border-lime-400/50 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={18} />
              PREVIOUS
            </button>

            <span className="rounded-xl border border-lime-400/20 bg-lime-400/10 px-5 py-3 font-mono text-sm text-lime-400">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={page === totalPages}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0e2925] px-5 py-3 font-bold transition hover:border-lime-400/50 disabled:cursor-not-allowed disabled:opacity-30"
            >
              NEXT
              <ChevronRight size={18} />
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}
