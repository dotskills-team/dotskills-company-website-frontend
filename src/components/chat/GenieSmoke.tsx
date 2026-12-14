import type { CSSProperties } from "react";

/* The smoke the chat window comes out of, like a genie from a lamp. Each puff
   is a soft gradient circle (no blur filter, so it is cheap to draw) that
   leaves the lamp, sways on the way up and settles into a funnel-shaped cloud.
   Movement is in globals.css (.genie-*). */

// x, y: final place as a share of the window width and height, from the lamp.
// size in rem. Phones with little memory only get the "core" puffs.
// Listed from the top of the cloud down; the top leaves first.
const PUFFS = [
  { x: -0.28, y: 0.8, size: 15, tone: 0, core: true },
  { x: 0.27, y: 0.82, size: 15, tone: 1, core: true },
  { x: 0, y: 0.76, size: 17, tone: 2, core: true },
  { x: -0.3, y: 0.6, size: 14, tone: 1 },
  { x: 0.3, y: 0.6, size: 14, tone: 0, core: true },
  { x: 0.02, y: 0.58, size: 14, tone: 1 },
  { x: -0.16, y: 0.44, size: 11, tone: 2, core: true },
  { x: 0.18, y: 0.42, size: 11, tone: 0 },
  { x: 0.09, y: 0.32, size: 8.5, tone: 1, core: true },
  { x: -0.05, y: 0.25, size: 7, tone: 0 },
  { x: -0.07, y: 0.18, size: 5.5, tone: 2, core: true },
  { x: 0.03, y: 0.12, size: 4.5, tone: 1 },
  { x: 0.02, y: 0.06, size: 3.5, tone: 2, core: true },
];

const SPARKS = [
  { x: -0.24, y: 0.34, gold: true },
  { x: 0.22, y: 0.4 },
  { x: -0.12, y: 0.55 },
  { x: 0.32, y: 0.62, gold: true },
  { x: -0.34, y: 0.68 },
  { x: 0.08, y: 0.78, gold: true },
];

// Puffs are drawn small and scaled up: they are soft anyway, and small
// textures are what keeps this smooth on low-end phones.
const DRAWN = 4;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export default function GenieSmoke({ light }: { light: boolean }) {
  return (
    <>
      {PUFFS.map(({ x, y, size, tone, core }, i) =>
        light && !core ? null : (
        <span
          key={i}
          className={`genie-puff genie-tone-${tone}`}
          style={
            {
              "--x": x,
              "--y": y,
              "--i": i,
              "--turn": i % 2 === 0 ? 1 : -1,
              "--size": size / DRAWN,
              width: `${DRAWN}rem`,
              height: `${DRAWN}rem`,
              margin: `${-DRAWN / 2}rem`,
            } as Vars
          }
        />
        ),
      )}
      {SPARKS.map(({ x, y, gold }, i) => (
        <svg
          key={`spark-${i}`}
          viewBox="0 0 24 24"
          className="genie-spark"
          fill={gold ? "#F5C518" : "#fff"}
          style={{ "--x": x, "--y": y, "--i": i } as Vars}
        >
          <path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12Z" />
        </svg>
      ))}
    </>
  );
}
