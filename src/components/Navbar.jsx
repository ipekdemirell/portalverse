import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Orbit, ChevronDown, ArrowUpRight, Radio } from "lucide-react";
import PortalLink from "./PortalLink";

const core = [
  { label: "Overview", path: "/" },
  { label: "Characters", path: "/characters" },
  { label: "Episodes", path: "/episodes" },
  { label: "Dimensions", path: "/locations" },
];
const explore = [
  { label: "Portal Gun", path: "/portal-gun", desc: "Dimension travel" },
  { label: "DNA Lab", path: "/dna-lab", desc: "Character analysis" },
  { label: "Citadel Missions", path: "/missions", desc: "Field operations" },
  { label: "Travel Passport", path: "/passport", desc: "Your discoveries" },
  { label: "Quantum Arcade", path: "/arcade", desc: "Identity simulation" },
];
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const location = useLocation();
  const active = path => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);
  return <header className="pv-pro-header sticky top-0 z-50">
    <div className="pv-pro-topline"><span><Radio size={11}/> INTERDIMENSIONAL NETWORK</span><span>EARTH C-137 <i/> CONNECTION SECURE</span></div>
    <nav className="pv-pro-nav mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-6">
      <PortalLink to="/" className="pv-pro-brand" onClick={() => setMenuOpen(false)}><span className="pv-pro-brand-mark"><Orbit size={22}/></span><span>PORTAL<span className="text-lime-300">VERSE</span><small>MULTIVERSE INTELLIGENCE</small></span></PortalLink>
      <div className="hidden items-center gap-1 lg:flex">
        {core.map(item => <PortalLink key={item.path} to={item.path} className={`pv-pro-navlink ${active(item.path) ? "is-active" : ""}`}>{item.label}</PortalLink>)}
        <div className="pv-pro-dropdown relative" onMouseEnter={() => setExploreOpen(true)} onMouseLeave={() => setExploreOpen(false)}>
          <button type="button" className={`pv-pro-navlink flex items-center gap-1 ${explore.some(item=>active(item.path)) ? "is-active" : ""}`} onClick={() => setExploreOpen(!exploreOpen)} aria-expanded={exploreOpen}>Experiences <ChevronDown size={14}/></button>
          {exploreOpen && <div className="pv-pro-dropdown-panel">{explore.map(item=><PortalLink key={item.path} to={item.path} onClick={()=>setExploreOpen(false)} className="pv-pro-dropdown-item"><span>{item.label}<small>{item.desc}</small></span><ArrowUpRight size={15}/></PortalLink>)}</div>}
        </div>
      </div>
      <PortalLink to="/portal-gun" className="pv-pro-nav-cta hidden items-center gap-2 lg:inline-flex">LAUNCH PORTAL <ArrowUpRight size={15}/></PortalLink>
      <button type="button" className="pv-pro-menu-toggle lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}</button>
    </nav>
    {menuOpen && <div className="pv-pro-mobile lg:hidden"><span className="pv-pro-mobile-label">EXPLORE THE WIKI</span>{core.map(item=><PortalLink key={item.path} to={item.path} onClick={()=>setMenuOpen(false)} className={`pv-pro-mobile-link ${active(item.path)?"is-active":""}`}>{item.label}<ArrowUpRight size={16}/></PortalLink>)}<span className="pv-pro-mobile-label mt-5">INTERACTIVE EXPERIENCES</span>{explore.map(item=><PortalLink key={item.path} to={item.path} onClick={()=>setMenuOpen(false)} className={`pv-pro-mobile-link ${active(item.path)?"is-active":""}`}>{item.label}<ArrowUpRight size={16}/></PortalLink>)}</div>}
  </header>;
}
