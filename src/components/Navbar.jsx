
import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Orbit } from "lucide-react";
import PortalLink from "./PortalLink";

const links = [
  { label: "Home", path: "/" },
  { label: "Characters", path: "/characters" },
  { label: "Episodes", path: "/episodes" },
  { label: "Locations", path: "/locations" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071b17]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <PortalLink
          to="/"
          className="flex items-center gap-2 text-xl font-black text-lime-400"
        >
          <Orbit size={28} />
          <span>MULTIVERSE</span>
        </PortalLink>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const isActive =
              link.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(link.path);

            return (
              <PortalLink
                key={link.path}
                to={link.path}
                className={`border-b-2 pb-2 text-sm font-semibold transition ${
                  isActive
                    ? "border-lime-400 text-lime-400"
                    : "border-transparent text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
              </PortalLink>
            );
          })}
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="space-y-4 border-t border-white/10 px-6 py-5 md:hidden">
          {links.map((link) => (
            <PortalLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="block text-sm text-slate-300 hover:text-lime-400"
            >
              {link.label}
            </PortalLink>
          ))}
        </div>
      )}
    </header>
  );
}
