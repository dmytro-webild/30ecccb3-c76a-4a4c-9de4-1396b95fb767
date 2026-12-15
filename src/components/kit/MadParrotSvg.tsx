import genrefData from "@/genref-1.json";

function pointsToD(pts: number[][]) {
  if (!pts || pts.length === 0) return "";
  return "M " + pts.map((p) => `${p[0]},${-p[1]}`).join(" L ") + " Z";
}

function shapeToD(shape: { outer: number[][]; holes?: number[][][] }) {
  let d = pointsToD(shape.outer);
  if (shape.holes) {
    for (const hole of shape.holes) {
      d += " " + pointsToD(hole);
    }
  }
  return d;
}

const ALL_SHAPE_PATHS = genrefData.shapes.map(shapeToD);
const BIRD_PATH = ALL_SHAPE_PATHS[1];

export function MadParrotIcon({ className = "size-6", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg
      viewBox="0.54 -0.50 0.46 0.48"
      fill={fill}
      fillRule="evenodd"
      clipRule="evenodd"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={BIRD_PATH} />
    </svg>
  );
}

export function MadParrotLogo({ className = "h-7 w-auto", fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg
      viewBox="-1.05 -0.55 2.1 1.1"
      fill={fill}
      fillRule="evenodd"
      clipRule="evenodd"
      aria-label="Mad Parrot Logo"
      className={`shrink-0 ${className}`}
    >
      {ALL_SHAPE_PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
