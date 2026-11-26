import { apiFetch } from "../services/api";
import DimensionMap from "../components/DimensionMap";

import { useEffect, useState } from "react";
import {
  Search,
  Globe2,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ArrowUpRight,
  Filter,
  X,
} from "lucide-react";
import PortalLink from "../components/PortalLink";


const locationTypes = [
  "Planet",
  "Cluster",
  "Space station",
  "Microverse",
  "TV",
  "Resort",
  "Fantasy town",
  "Dream",
  "Dimension",
  "Menagerie",
  "Game",
  "Customs",
  "Daycare",
  "Dwarf planet",
  "Asteroid",
  "Consciousness",
  "Spacecraft",
  "Artificially generated world",
  "Machine",
  "Arcade",
  "Quadrant",
  "Quasar",
  "Unknown",
];

export default function Locations() {
  const [locations, setLocations] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(0);
  const [totalLocations, setTotalLocations] = useState(0);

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

        if (type) {
          params.set("type", type);
        }

        const response = await apiFetch(
          `/location?${params.toString()}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          if (!controller.signal.aborted) {
            setLocations([]);
            setTotalPages(0);
            setTotalLocations(0);
          }
          return;
        }

        if (!response.ok) {
          throw new Error(
            `Failed to load locations (${response.status}).`
          );
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setLocations(data.results ?? []);
          setTotalPages(data.info?.pages ?? 0);
          setTotalLocations(data.info?.count ?? 0);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.message);
          setLocations([]);
          setTotalPages(0);
          setTotalLocations(0);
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
  }, [search, type, page, retry]);

  function resetFilters() {
    setSearch("");
    setType("");
    setPage(1);
  }

  function changePage(nextPage) {
    if (nextPage < 1 || nextPage > totalPages) return;

    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const hasFilters = Boolean(search || type);

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(34,211,238,0.15),transparent_40%)]" />
      <div className="pointer-events-none absolute left-0 top-60 h-96 w-96 rounded-full bg-lime-400/5 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:py-20">
        
        <div className="mb-12">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 font-mono text-xs tracking-widest text-lime-400">
            <Globe2 size={16} />
            INTERDIMENSIONAL NAVIGATION ONLINE
          </div>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            DIMENSION{" "}
            <span className="text-lime-400">
              EXPLORER.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            Discover strange planets, alternate realities,
            mysterious dimensions and the lifeforms inhabiting them.
          </p>
        </div>

        
        <section className="mb-10 rounded-3xl border border-white/10 bg-[#0e2925]/90 p-5 sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <Filter size={19} className="text-lime-400" />
            <h2 className="font-mono text-sm font-bold tracking-widest">
              DIMENSION SCANNER
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
            <label className="relative block">
              <span className="sr-only">
                Search locations
              </span>

              <Search
                size={20}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search planets and dimensions..."
                className="w-full rounded-xl border border-white/10 bg-[#0a211d] py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-lime-400"
              />
            </label>

            <label className="block">
              <span className="sr-only">
                Filter location type
              </span>

              <select
                value={type}
                onChange={(event) => {
                  setType(event.target.value);
                  setPage(1);
                }}
                className="w-full rounded-xl border border-white/10 bg-[#0a211d] px-4 py-4 text-white outline-none focus:border-lime-400"
              >
                <option value="">All location types</option>

                {locationTypes.map((locationType) => (
                  <option
                    key={locationType}
                    value={locationType}
                  >
                    {locationType}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-lime-400 hover:text-lime-300"
            >
              <X size={16} />
              CLEAR FILTERS
            </button>
          )}
        </section>

        
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MapPin size={21} className="text-lime-400" />

            <p className="font-mono text-sm text-slate-400">
              {loading
                ? "SCANNING DIMENSIONS..."
                : `${totalLocations.toLocaleString()} LOCATIONS DETECTED`}
            </p>
          </div>

          {!loading && totalPages > 0 && (
            <p className="font-mono text-xs text-slate-500">
              PAGE {page} / {totalPages}
            </p>
          )}
        </div>

        
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }, (_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl border border-white/10 bg-white/5"
              />
            ))}
          </div>
        )}

        
        {!loading && error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-400/30 bg-red-950/20 p-10 text-center"
          >
            <h2 className="text-xl font-bold text-red-300">
              DIMENSION CONNECTION FAILED
            </h2>

            <p className="mt-3 text-slate-300">
              {error}
            </p>

            <button
              type="button"
              onClick={() => setRetry((n) => n + 1)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
            >
              <RefreshCw size={18} />
              RETRY SCAN
            </button>
          </div>
        )}

        
        {!loading && !error && locations.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-[#0e2925] px-6 py-20 text-center">
            <Globe2
              size={48}
              className="mx-auto mb-6 text-lime-400"
            />

            <h2 className="text-2xl font-black">
              NO DIMENSIONS FOUND
            </h2>

            <p className="mt-4 text-slate-400">
              No locations match your current search.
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

        {!loading && !error && <DimensionMap locations={locations} />}

        
        {!loading && !error && locations.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => (
              <PortalLink
                key={location.id}
                to={`/locations/${location.id}`}
                className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0e2925] p-7 transition duration-300 hover:-translate-y-2 hover:border-lime-400/50 hover:shadow-[0_0_40px_rgba(132,204,22,0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-400"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lime-400/5 blur-[45px] transition group-hover:bg-lime-400/15" />

                <div className="relative mb-8 flex items-start justify-between">
                  <div className="rounded-2xl border border-lime-400/20 bg-lime-400/10 p-4 text-lime-400">
                    <Globe2 size={28} />
                  </div>

                  <span className="font-mono text-xs text-slate-500">
                    #{String(location.id).padStart(3, "0")}
                  </span>
                </div>

                <h2 className="relative mb-3 text-2xl font-black transition group-hover:text-lime-400">
                  {location.name}
                </h2>

                <p className="relative mb-6 font-mono text-xs tracking-widest text-lime-400">
                  {location.type || "UNKNOWN TYPE"}
                </p>

                <div className="relative mt-auto space-y-3 border-t border-white/10 pt-5 text-sm text-slate-400">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span className="truncate">
                      {location.dimension || "Unknown dimension"}
                    </span>
                  </p>

                  <p className="flex items-center gap-2">
                    <Users size={16} />
                    {location.residents.length} known residents
                  </p>
                </div>

                <div className="relative mt-6 flex items-center justify-between font-mono text-xs font-bold tracking-widest text-lime-400">
                  EXPLORE DIMENSION
                  <ArrowUpRight
                    size={20}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </PortalLink>
            ))}
          </div>
        )}

        
        {!loading && !error && totalPages > 1 && (
          <nav
            aria-label="Location pages"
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
