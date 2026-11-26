
import { useMemo } from "react";

const planetTypes = [
  {
    name: "saturn",
    surface:
      "repeating-linear-gradient(8deg, #e9cfa0 0px, #b58c62 9px, #e2bd8a 16px, #816347 24px)",
  },
  {
    name: "jupiter",
    surface:
      "repeating-linear-gradient(0deg, #d5a47b 0px, #f2d5b3 12px, #975a43 19px, #e8c19a 31px, #bd7854 40px)",
  },
  {
    name: "earth",
    surface:
      "radial-gradient(ellipse at 35% 35%, #58b876 0%, #267f56 19%, transparent 32%), radial-gradient(ellipse at 70% 65%, #5caf6d 0%, #287f5b 18%, transparent 30%), radial-gradient(circle at 35% 30%, #6cdef4, #1d76ae 55%, #092a54)",
  },
  {
    name: "rocky",
    surface:
      "radial-gradient(circle at 25% 30%, #524653 0 7%, transparent 10%), radial-gradient(circle at 65% 60%, #55434d 0 11%, transparent 14%), radial-gradient(circle at 40% 35%, #b2a2a0, #6a5c68 65%, #29232e)",
  },
  {
    name: "neptune",
    surface:
      "repeating-linear-gradient(0deg, #1648a4 0px, #347cde 13px, #65b5ef 22px, #184caa 34px)",
  },
  {
    name: "mars",
    surface:
      "radial-gradient(circle at 25% 40%, #a9482f 0 13%, transparent 20%), radial-gradient(circle at 65% 65%, #873725 0 12%, transparent 20%), radial-gradient(circle at 35% 30%, #e99865, #a64b31 65%, #51231e)",
  },
];

export default function FloatingPlanets({ count = 12 }) {
  const planets = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        type: planetTypes[i % planetTypes.length],
        size: 50 + Math.random() * 75,
        top: 5 + Math.random() * 85,
        left: 3 + Math.random() * 90,
        duration: 7 + Math.random() * 6,
        delay: -Math.random() * 35,
        moveX: -170 + Math.random() * 340,
        moveY: -140 + Math.random() * 280,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ overflow: "visible" }}
    >
      <style>
        {`
          @keyframes multiverse-planet-float {
            0%, 100% {
              transform: translate3d(0, 0, 0);
            }
            50% {
              transform: translate3d(
                var(--move-x),
                var(--move-y),
                0
              );
            }
          }

          .multiverse-planet {
            position: absolute;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: multiverse-planet-float
              var(--duration) ease-in-out infinite;
            animation-delay: var(--delay);
          }

          @media (prefers-reduced-motion: reduce) {
            .multiverse-planet {
              animation: none;
            }
          }
        `}
      </style>

      {planets.map((planet) => (
        <div
          key={planet.id}
          className="multiverse-planet"
          style={{
            width: planet.size * 2,
            height: planet.size * 2,
            top: `${planet.top}%`,
            left: `${planet.left}%`,
            "--move-x": `${planet.moveX}px`,
            "--move-y": `${planet.moveY}px`,
            "--duration": `${planet.duration}s`,
            "--delay": `${planet.delay}s`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: planet.size,
              height: planet.size,
              flexShrink: 0,
              borderRadius: "50%",
              background: planet.type.surface,
              boxShadow:
                "inset -16px -12px 22px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 28% 24%, rgba(255,255,255,0.4), transparent 42%)",
              }}
            />
          </div>

          {planet.type.name === "saturn" && (
            <div
              style={{
                position: "absolute",
                width: planet.size * 1.8,
                height: planet.size * 0.55,
                border: `${Math.max(5, planet.size * 0.09)}px solid rgba(224,194,145,0.85)`,
                borderRadius: "50%",
                transform: "rotate(-25deg)",
                boxShadow:
                  "0 0 12px rgba(224,194,145,0.2)",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
