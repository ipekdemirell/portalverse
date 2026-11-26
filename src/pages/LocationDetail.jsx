import { apiFetch } from "../services/api";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowLeft,
  Globe2,
  MapPin,
  Users,
  Orbit,
} from "lucide-react";
import PortalLink from "../components/PortalLink";


export default function LocationDetail() {
  const { id } = useParams();

  const [location, setLocation] = useState(null);
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Load the location and its resident characters from the API.
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError("");
      setLocation(null);
      setResidents([]);

      try {
        const response = await apiFetch(
          `/location/${id}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Dimension not found.");
        }

        const data = await response.json();

        if (controller.signal.aborted) return;
        setLocation(data);

        const residentIds = data.residents.map(
          (url) => Number(url.split("/").pop())
        );

        if (residentIds.length > 0) {
          const residentResponse = await apiFetch(
            `/character/${residentIds.join(",")}`,
            { signal: controller.signal }
          );

          if (!residentResponse.ok) {
            throw new Error("Failed to load residents.");
          }

          const residentData = await residentResponse.json();

          if (!controller.signal.aborted) {
            setResidents(
              Array.isArray(residentData)
                ? residentData
                : [residentData]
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

    loadData();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#071411]">
        <div className="text-center">
          <Orbit
            size={48}
            className="mx-auto mb-6 animate-spin text-lime-400"
          />
          <p className="font-mono text-sm tracking-[0.3em] text-lime-400">
            SCANNING DIMENSION...
          </p>
        </div>
      </main>
    );
  }

  if (error || !location) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center gap-6 bg-[#071411] px-6 text-center text-white">
        <h1 className="text-3xl font-black text-red-400">
          DIMENSION SCAN FAILED
        </h1>
        <p className="text-slate-400">
          {error || "Unknown dimension."}
        </p>
        <PortalLink
          to="/locations"
          className="rounded-xl bg-lime-400 px-6 py-3 font-bold text-black"
        >
          BACK TO LOCATIONS
        </PortalLink>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <PortalLink
          to="/locations"
          className="mb-12 inline-flex items-center gap-3 text-lime-400 transition hover:text-lime-300"
        >
          <ArrowLeft size={20} />
          BACK TO DIMENSION EXPLORER
        </PortalLink>

        <section className="relative overflow-hidden rounded-3xl border border-lime-400/20 bg-[#0e2925] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-lime-400/10 blur-[90px]" />

          <div className="relative">
            <p className="mb-5 font-mono text-xs tracking-[0.3em] text-lime-400">
              DIMENSION #{String(location.id).padStart(3, "0")}
            </p>

            <h1 className="mb-10 text-4xl font-black sm:text-6xl">
              {location.name}
            </h1>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  label: "LOCATION TYPE",
                  value: location.type || "Unknown",
                  Icon: Globe2,
                },
                {
                  label: "DIMENSION",
                  value: location.dimension || "Unknown",
                  Icon: MapPin,
                },
                {
                  label: "KNOWN RESIDENTS",
                  value: location.residents.length,
                  Icon: Users,
                },
              ].map(({ label, value, Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <Icon className="mb-5 text-lime-400" size={26} />
                  <p className="mb-2 font-mono text-xs tracking-widest text-slate-400">
                    {label}
                  </p>
                  <p className="text-xl font-bold">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-lime-400">
            LIFE FORM SCANNER
          </p>

          <h2 className="mb-8 text-3xl font-black sm:text-4xl">
            DIMENSION RESIDENTS
          </h2>

          {residents.length === 0 ? (
            <p className="text-slate-400">
              No residents recorded in this dimension.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {residents.map((character) => (
                <PortalLink
                  key={character.id}
                  to={`/characters/${character.id}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0e2925] transition duration-300 hover:-translate-y-1 hover:border-lime-400/50"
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
                    <h3 className="font-bold">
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
