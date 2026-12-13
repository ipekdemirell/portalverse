import { useState } from "react";
import "./RickSpaceship.css";

// Decorative spaceship travels around the viewport edges alongside the planets.
export default function RickSpaceship() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="pv-spaceship-layer" aria-label="Rick and Morty flying through the multiverse">
      <div className="pv-spaceship-flight">
        <div className="pv-spaceship-bob">
          <img src="/rick-spaceship.png" alt="" draggable="false" />
          <span className="pv-spaceship-trail" aria-hidden="true" />
        </div>
      </div>
      <button type="button" className="pv-spaceship-hide" onClick={() => setVisible(false)} aria-label="Hide Rick's spaceship" title="Hide spaceship">×</button>
    </div>
  );
}
