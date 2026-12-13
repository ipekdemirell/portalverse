import { useEffect, useState } from "react";
import "./MiniRickMorty.css";

export default function MiniRickMorty() {
  const [visible, setVisible] = useState(() => {
    try { return localStorage.getItem("portalverse-mini-duo") !== "hidden"; }
    catch { return true; }
  });

  useEffect(() => {
    try { localStorage.setItem("portalverse-mini-duo", visible ? "visible" : "hidden"); }
    catch { /* Storage may be unavailable. */ }
  }, [visible]);

  return (
    <div className="mini-duo-root" aria-label="Mini Rick and Morty animated companions">
      {visible && (
        <div className="mini-duo-stage" aria-hidden="true">
          <div className="mini-duo-portal mini-duo-portal-a" />
          <div className="mini-duo-portal mini-duo-portal-b" />
          <img className="mini-duo-rick" src="/images/mini-rick.png" alt="" draggable="false" />
          <img className="mini-duo-morty" src="/images/mini-morty.png" alt="" draggable="false" />
          <div className="mini-duo-speech">Morty, hurry up!</div>
        </div>
      )}
      <button className="mini-duo-toggle" type="button" onClick={() => setVisible(v => !v)}
        aria-label={visible ? "Hide Rick and Morty" : "Show Rick and Morty"}>
        {visible ? "Hide duo" : "Show duo"}
      </button>
    </div>
  );
}
