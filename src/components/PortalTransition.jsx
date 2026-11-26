
import { useEffect } from "react";

export default function PortalTransition({ active }) {
  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  if (!active) return null;

  return (
    <div
      className="portal-transition"
      aria-hidden="true"
    >
      <div className="portal-vortex">
        <div className="portal-layer portal-layer-one" />
        <div className="portal-layer portal-layer-two" />
        <div className="portal-layer portal-layer-three" />
        <div className="portal-core" />
      </div>
    </div>
  );
}
