import type { SignPlace } from "../types";

type Point = [number, number];

const DOTS: Partial<Record<SignPlace, Point[]>> = {
  "top-of-head": [[60, 12]],
  forehead: [[60, 25]],
  temples: [
    [38, 37],
    [82, 37],
  ],
  mouth: [[60, 56]],
  chest: [[60, 98]],
};

function Marker({ at: [cx, cy] }: { at: Point }) {
  return (
    <g className="placement__hit">
      <circle cx={cx} cy={cy} r="6" className="placement__pulse" />
      <circle cx={cx} cy={cy} r="6" className="placement__dot" />
    </g>
  );
}

export function SignPlacement({ place, size = 132 }: { place: SignPlace; size?: number }) {
  return (
    <svg
      className="placement"
      viewBox="0 0 120 124"
      width={size}
      height={size}
      role="img"
      aria-label={`Sign position: ${place.replace(/-/g, " ")}`}
    >
      <g className="placement__body">
        <path d="M52 58 V70 C34 74 18 88 16 124 M68 58 V70 C86 74 102 88 104 124" />
        <circle cx="60" cy="37" r="21" />
        <rect x="42" y="29" width="36" height="14" rx="6" className="placement__mask" />
        <path d="M60 43 V50" className="placement__strap" />
      </g>

      {place === "forearm" && (
        <>
          <path d="M28 104 H92" className="placement__arm" />
          <Marker at={[60, 104]} />
        </>
      )}

      {place === "in-front" && (
        <>
          <rect x="32" y="84" width="56" height="30" rx="10" className="placement__zone" />
          <Marker at={[60, 99]} />
        </>
      )}

      {place === "arms-wide" && (
        <>
          <path d="M32 98 H6 M13 91 L6 98 L13 105" className="placement__arrow" />
          <path d="M88 98 H114 M107 91 L114 98 L107 105" className="placement__arrow" />
          <Marker at={[60, 12]} />
        </>
      )}

      {DOTS[place]?.map((p) => <Marker key={p.join()} at={p} />)}
    </svg>
  );
}
