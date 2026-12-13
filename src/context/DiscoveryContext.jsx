import { createContext, useContext, useEffect, useState } from "react";

const KEY = "portalverse-discovery-v4";
const DiscoveryContext = createContext(null);
const initial = { locations: [], characters: [], missions: [], favorites: [] };

export function DiscoveryProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      return { ...initial, ...saved };
    } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* Storage may be unavailable. */ } }, [data]);
  function record(type, id) {
    if (!Object.hasOwn(initial, type)) return;
    setData(prev => ({ ...prev, [type]: [...new Set([...prev[type], String(id)])] }));
  }
  function toggleFavorite(id) {
    setData(prev => ({ ...prev, favorites: prev.favorites.includes(String(id)) ? prev.favorites.filter(x => x !== String(id)) : [...prev.favorites, String(id)] }));
  }
  return <DiscoveryContext.Provider value={{ data, record, toggleFavorite }}>{children}</DiscoveryContext.Provider>;
}
export function useDiscovery() {
  const value = useContext(DiscoveryContext);
  if (!value) throw new Error("DiscoveryProvider is missing");
  return value;
}
