
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";
import PortalTransition from "./PortalTransition";

const PortalContext = createContext(null);

const PORTAL_DURATION = 850;
const NAVIGATION_DELAY = 450;

export function PortalProvider({ children }) {
  const navigate = useNavigate();

  const [active, setActive] = useState(false);
  const activeRef = useRef(false);
  const timersRef = useRef([]);

  function travelTo(path) {
    if (activeRef.current) return;

    activeRef.current = true;
    setActive(true);

    const navigationTimer = setTimeout(() => {
      navigate(path);
    }, NAVIGATION_DELAY);

    const finishTimer = setTimeout(() => {
      setActive(false);
      activeRef.current = false;
      timersRef.current = [];
    }, PORTAL_DURATION);

    timersRef.current = [navigationTimer, finishTimer];
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <PortalContext.Provider value={{ travelTo }}>
      {children}
      <PortalTransition active={active} />
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);

  if (!context) {
    throw new Error(
      "usePortal must be used inside PortalProvider"
    );
  }

  return context;
}
