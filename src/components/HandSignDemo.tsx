import type { HandSign } from "../types";

interface Props {
  sign: HandSign;
  large?: boolean;
}

/** Stylized hand illustrations for each scuba animal signal. */
export function HandSignDemo({ sign, large }: Props) {
  return (
    <div className={`hand-sign ${large ? "hand-sign--large" : ""}`} data-motion={sign.motion}>
      <svg viewBox="0 0 240 180" className="hand-sign__svg" aria-hidden="true">
        <defs>
          <linearGradient id="handFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9af0e4" />
            <stop offset="100%" stopColor="#2ec4b6" />
          </linearGradient>
        </defs>

        {sign.motion === "fin" && (
          <g className="hs-fin" transform="translate(120,95)">
            {/* forearm */}
            <path d="M-10 55c-8 18-6 28 4 34" fill="none" stroke="url(#handFill)" strokeWidth="14" strokeLinecap="round" />
            {/* palm on crown */}
            <ellipse cx="0" cy="18" rx="28" ry="22" fill="url(#handFill)" />
            {/* dorsal fin fingers stacked vertical */}
            <rect className="hs-fin-blade" x="-9" y="-52" width="18" height="58" rx="9" fill="url(#handFill)" />
            <path d="M-22 8c-10-2-16 4-14 12M22 8c10-2 16 4 14 12" fill="none" stroke="url(#handFill)" strokeWidth="10" strokeLinecap="round" />
          </g>
        )}

        {sign.motion === "swim" && (
          <g className="hs-swim" transform="translate(120,90)">
            {/* stacked palms */}
            <ellipse cx="-8" cy="8" rx="34" ry="22" fill="url(#handFill)" opacity="0.95" />
            <ellipse cx="10" cy="-6" rx="34" ry="22" fill="url(#handFill)" />
            {/* thumbs as flippers */}
            <path className="hs-flipper-l" d="M-40 0c-18-8-28-4-32 6 8 10 20 12 34 8" fill="url(#handFill)" />
            <path className="hs-flipper-r" d="M42 -8c18-6 28 0 30 10-10 10-22 10-36 4" fill="url(#handFill)" />
            <circle cx="-18" cy="4" r="3" fill="#021a24" opacity="0.25" />
            <circle cx="18" cy="-8" r="3" fill="#021a24" opacity="0.25" />
          </g>
        )}

        {sign.motion === "wave" && (
          <g className="hs-wave" transform="translate(40,95)">
            <path d="M20 40c10-40 18-58 34-62 8-2 14 6 12 16-6 20-8 36-6 52" fill="url(#handFill)" />
            <path d="M66 46c8-36 20-54 38-56 10-1 14 10 10 18-8 18-10 34-8 50" fill="url(#handFill)" opacity="0.9" />
            <rect className="hs-wing-l" x="8" y="-8" width="70" height="18" rx="9" fill="url(#handFill)" />
            <rect className="hs-wing-r" x="90" y="-8" width="70" height="18" rx="9" fill="url(#handFill)" opacity="0.88" />
          </g>
        )}

        {sign.motion === "snap" && (
          <g className="hs-snap" transform="translate(120,88)">
            <circle cx="-36" cy="10" r="26" fill="url(#handFill)" />
            <circle cx="36" cy="10" r="26" fill="url(#handFill)" />
            <path className="hs-claws" d="M-46-8c-4-22 0-34 8-40M-26-10c2-20 8-32 16-36M26-10c-2-20-8-32-16-36M46-8c4-22 0-34-8-40" fill="none" stroke="url(#handFill)" strokeWidth="9" strokeLinecap="round" />
            <path d="M-36 30v24M36 30v24" fill="none" stroke="url(#handFill)" strokeWidth="12" strokeLinecap="round" />
          </g>
        )}

        {sign.motion === "wiggle" && (
          <g className="hs-wiggle" transform="translate(120,100)">
            <ellipse cx="0" cy="18" rx="30" ry="24" fill="url(#handFill)" />
            <path d="M0 40v28" fill="none" stroke="url(#handFill)" strokeWidth="14" strokeLinecap="round" />
            <g className="hs-tentacles">
              <path d="M-22 4c-8-28-6-48 2-62" fill="none" stroke="url(#handFill)" strokeWidth="8" strokeLinecap="round" />
              <path d="M-8 0c-2-32 2-52 8-66" fill="none" stroke="url(#handFill)" strokeWidth="8" strokeLinecap="round" />
              <path d="M8 0c2-32-2-52-6-66" fill="none" stroke="url(#handFill)" strokeWidth="8" strokeLinecap="round" />
              <path d="M22 4c8-28 10-48 4-62" fill="none" stroke="url(#handFill)" strokeWidth="8" strokeLinecap="round" />
              <path d="M30 12c14-18 22-28 28-36" fill="none" stroke="url(#handFill)" strokeWidth="7" strokeLinecap="round" />
            </g>
          </g>
        )}

        {sign.motion === "chomp" && (
          <g className="hs-chomp" transform="translate(120,95)">
            <path d="M-50 30c0-8 8-18 22-18h56c14 0 22 10 22 18" fill="url(#handFill)" />
            <path className="hs-jaw" d="M-48 8c4-36 28-58 48-58s44 22 48 58" fill="none" stroke="url(#handFill)" strokeWidth="16" strokeLinecap="round" />
            <path d="M-20 8h40" stroke="#021a24" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
            <path d="M-10 55v20M10 55v20" fill="none" stroke="url(#handFill)" strokeWidth="12" strokeLinecap="round" />
          </g>
        )}

        {sign.motion === "inflate" && (
          <g className="hs-inflate" transform="translate(120,85)">
            <circle className="hs-balloon" cx="0" cy="0" r="48" fill="url(#handFill)" />
            <path d="M-14-8c0-6 6-10 14-10s14 4 14 10" fill="none" stroke="#021a24" strokeWidth="4" opacity="0.3" strokeLinecap="round" />
            <circle cx="-14" cy="-4" r="5" fill="#021a24" opacity="0.28" />
            <circle cx="14" cy="-4" r="5" fill="#021a24" opacity="0.28" />
            <path d="M-8 40c4 18 4 28 0 36M8 40c-4 18-4 28 0 36" fill="none" stroke="url(#handFill)" strokeWidth="12" strokeLinecap="round" />
          </g>
        )}

        {sign.motion === "point" && (
          <g className="hs-point" transform="translate(120,105)">
            <ellipse cx="0" cy="10" rx="32" ry="26" fill="url(#handFill)" />
            <path className="hs-finger" d="M0-8v-62" fill="none" stroke="url(#handFill)" strokeWidth="14" strokeLinecap="round" />
            <path d="M-18 0c-14-8-22-6-26 2M18 0c14-8 22-6 26 2M-10 18c-16 4-24 12-22 20M10 18c16 4 24 12 22 20" fill="none" stroke="url(#handFill)" strokeWidth="10" strokeLinecap="round" />
            <path d="M0 34v28" fill="none" stroke="url(#handFill)" strokeWidth="14" strokeLinecap="round" />
          </g>
        )}
      </svg>
      <div className="hand-sign__meta">
        <p className="hand-sign__name">{sign.name}</p>
        <p className="hand-sign__how">{sign.howTo}</p>
      </div>
    </div>
  );
}
