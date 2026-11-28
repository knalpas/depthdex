import type { HandSign } from "../types";

interface Props {
  sign: HandSign;
  large?: boolean;
}

export function HandSignDemo({ sign, large }: Props) {
  return (
    <div className={`hand-sign ${large ? "hand-sign--large" : ""}`} data-motion={sign.motion}>
      <svg viewBox="0 0 200 160" className="hand-sign__svg" aria-hidden="true">
        {/* Left arm / support */}
        <g className="hand-sign__support">
          <path
            d="M48 140c8-28 18-48 34-58"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <circle cx="86" cy="78" r="16" fill="currentColor" opacity="0.9" />
        </g>

        {/* Primary hand — morphs by motion via CSS transforms on groups */}
        <g className="hand-sign__primary">
          {sign.motion === "fin" && (
            <g transform="translate(100,42)">
              <rect x="-8" y="-36" width="16" height="40" rx="6" fill="currentColor" className="hs-fin" />
              <ellipse cx="0" cy="12" rx="22" ry="16" fill="currentColor" />
            </g>
          )}
          {sign.motion === "swim" && (
            <g transform="translate(110,70)" className="hs-swim">
              <ellipse cx="-12" cy="0" rx="20" ry="14" fill="currentColor" />
              <ellipse cx="14" cy="0" rx="20" ry="14" fill="currentColor" opacity="0.85" />
              <path d="M-28-6h-14M34-6h14M-28 6h-10M34 6h10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
          {sign.motion === "wave" && (
            <g transform="translate(70,78)" className="hs-wave">
              <rect x="0" y="-8" width="70" height="16" rx="8" fill="currentColor" />
              <rect x="78" y="-8" width="50" height="16" rx="8" fill="currentColor" opacity="0.85" />
            </g>
          )}
          {sign.motion === "snap" && (
            <g transform="translate(100,72)" className="hs-snap">
              <circle cx="-22" cy="0" r="18" fill="currentColor" />
              <circle cx="22" cy="0" r="18" fill="currentColor" />
              <path d="M-22-22v-16M22-22v-16" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="hs-claws" />
            </g>
          )}
          {sign.motion === "wiggle" && (
            <g transform="translate(108,70)" className="hs-wiggle">
              <circle cx="0" cy="8" r="18" fill="currentColor" />
              <path
                d="M-16-8c-2-18 2-28 6-34M-4-12c0-20 4-30 8-36M8-10c2-18 6-28 10-34M18-6c4-14 8-24 12-30"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
                className="hs-tentacles"
              />
            </g>
          )}
          {sign.motion === "chomp" && (
            <g transform="translate(108,68)" className="hs-chomp">
              <path d="M-28 8c0-22 14-36 28-36s28 14 28 36" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" className="hs-jaw" />
              <path d="M-20 10h40" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </g>
          )}
          {sign.motion === "inflate" && (
            <g transform="translate(110,72)" className="hs-inflate">
              <circle cx="0" cy="0" r="28" fill="currentColor" className="hs-balloon" />
              <circle cx="-8" cy="-6" r="4" fill="#021a24" opacity="0.35" />
              <circle cx="10" cy="-4" r="4" fill="#021a24" opacity="0.35" />
            </g>
          )}
          {sign.motion === "point" && (
            <g transform="translate(108,70)" className="hs-point">
              <circle cx="0" cy="10" r="18" fill="currentColor" />
              <path d="M0-8v-36" stroke="currentColor" strokeWidth="10" strokeLinecap="round" className="hs-finger" />
              <path d="M-14 0l-12-10M14 0l12-10" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            </g>
          )}
        </g>
      </svg>
      <div className="hand-sign__meta">
        <p className="hand-sign__name">{sign.name}</p>
        <p className="hand-sign__how">{sign.howTo}</p>
      </div>
    </div>
  );
}
