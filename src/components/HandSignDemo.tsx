import { useId } from "react";
import type { HandSign } from "../types";

const skin = "#f3e4d2";
const line = "#2a211c";

interface Props {
  sign: HandSign;
  large?: boolean;
}

/** Recreational dive signals drawn as hands, not abstract blobs. Shops vary; these match common buddy practice. */
export function HandSignDemo({ sign, large }: Props) {
  const titleId = useId();
  return (
    <div className={`hand-sign ${large ? "hand-sign--large" : ""}`} data-motion={sign.motion}>
      <svg viewBox="0 0 280 200" className="hand-sign__svg" role="img" aria-labelledby={titleId}>
        <title id={titleId}>{sign.name}</title>
        <Scene name={sign.name} />
      </svg>
      <div className="hand-sign__meta">
        <p className="hand-sign__name">{sign.name}</p>
        <p className="hand-sign__how">{sign.howTo}</p>
      </div>
    </div>
  );
}

function Scene({ name }: { name: string }) {
  switch (name) {
    case "Dorsal fin":
      return (
        <g>
          <Diver />
          <g className="hs-move">
            <FlatHand x={140} y={78} rotate={0} />
          </g>
        </g>
      );
    case "Hammer head":
      return (
        <g>
          <Diver />
          <FlatHand x={140} y={78} />
          <Fist x={92} y={108} rotate={-20} />
          <Fist x={188} y={108} rotate={20} flip />
        </g>
      );
    case "Big shark":
      return (
        <g>
          <Diver />
          <FlatHand x={140} y={78} />
          <FlatHand x={78} y={150} rotate={-70} scale={0.8} />
          <FlatHand x={202} y={150} rotate={70} scale={0.8} flip />
        </g>
      );
    case "Turtle swim":
      return (
        <g className="hs-move">
          <rect x="78" y="78" width="108" height="30" rx="15" fill={skin} />
          <rect x="170" y="84" width="40" height="18" rx="9" fill={skin} />
          <ellipse cx="78" cy="108" rx="16" ry="11" fill={skin} />
          <rect x="86" y="48" width="100" height="28" rx="14" fill={skin} />
          <rect x="172" y="54" width="36" height="16" rx="8" fill={skin} />
          <ellipse cx="90" cy="46" rx="15" ry="10" fill={skin} />
          <path d="M120 56v16M140 56v16M160 56v16" stroke={line} strokeWidth="1.4" opacity="0.35" />
          <path d="M112 86v16M136 86v16M158 86v16" stroke={line} strokeWidth="1.4" opacity="0.35" />
        </g>
      );
    case "Wing wave":
      return (
        <g>
          <Diver />
          <g className="hs-move">
            <FlatHand x={62} y={118} rotate={-78} />
            <FlatHand x={218} y={118} rotate={78} flip />
          </g>
        </g>
      );
    case "Flat wave":
      return (
        <g>
          <Diver />
          <g className="hs-move">
            <FlatHand x={168} y={156} rotate={-8} scale={0.95} />
          </g>
        </g>
      );
    case "Chomping jaw":
      return (
        <g>
          <path d="M70 118h90" stroke={skin} strokeWidth="16" strokeLinecap="round" />
          <g className="hs-move">
            <OpenHand x={168} y={118} rotate={-90} />
          </g>
        </g>
      );
    case "Wiggling tentacles":
      return (
        <g className="hs-move">
          <Fist x={140} y={88} fingersDown />
        </g>
      );
    case "Claw snap":
      return (
        <g className="hs-move">
          <Claw x={104} y={100} />
          <Claw x={176} y={100} flip />
        </g>
      );
    case "Spiny fins":
      return (
        <g>
          <Diver />
          <SpreadHand x={86} y={108} rotate={-30} />
          <SpreadHand x={194} y={108} rotate={30} flip />
        </g>
      );
    case "Inflate":
      return (
        <g className="hs-move">
          <Dome x={112} y={110} />
          <Dome x={168} y={110} flip />
        </g>
      );
    case "Trigger flick":
      return (
        <g>
          <Diver />
          <g className="hs-move">
            <PointHand x={140} y={70} />
          </g>
        </g>
      );
    case "Big mouth":
      return (
        <g className="hs-move">
          <OpenHand x={100} y={100} rotate={20} />
          <OpenHand x={180} y={100} rotate={-20} flip />
        </g>
      );
    case "Long snout":
      return (
        <g>
          <Diver />
          <FlatHand x={196} y={112} rotate={-90} />
        </g>
      );
    case "Small reef fish":
      return (
        <g className="hs-move">
          <Pinch x={140} y={100} />
        </g>
      );
    case "Curled neck":
      return (
        <g>
          <Diver />
          <path d="M140 70c8-18 8-28-2-36" stroke={skin} strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="136" cy="32" r="6" fill={skin} />
        </g>
      );
    case "Tiny crawler":
      return (
        <g>
          <path d="M70 130h120" stroke={skin} strokeWidth="18" strokeLinecap="round" />
          <g className="hs-move">
            <Pinch x={150} y={108} scale={0.7} />
          </g>
        </g>
      );
    case "Dangling tentacles":
      return (
        <g>
          <Dome x={140} y={70} scale={1.15} />
          <g className="hs-move">
            <SpreadHand x={140} y={128} rotate={180} scale={0.72} />
          </g>
        </g>
      );
    case "Dolphin swim":
      return (
        <g>
          <Diver />
          <g className="hs-move">
            <FlatHand x={176} y={118} rotate={-90} />
          </g>
        </g>
      );
    case "Flipper clap":
      return (
        <g className="hs-move">
          <FlatHand x={118} y={100} rotate={10} />
          <FlatHand x={162} y={100} rotate={-10} flip />
        </g>
      );
    case "Big lips":
      return (
        <g>
          <Diver />
          <circle cx="140" cy="118" r="16" fill="none" stroke={skin} strokeWidth="6" />
          <FlatHand x={70} y={150} rotate={-70} scale={0.75} />
          <FlatHand x={210} y={150} rotate={70} scale={0.75} flip />
        </g>
      );
    case "Lure bob":
      return (
        <g>
          <path d="M80 130h70" stroke={skin} strokeWidth="16" strokeLinecap="round" />
          <Fist x={150} y={118} />
          <g className="hs-move">
            <path d="M150 96v-28" stroke={skin} strokeWidth="6" strokeLinecap="round" />
            <circle cx="150" cy="62" r="6" fill={skin} />
          </g>
        </g>
      );
    case "School flutter":
      return (
        <g className="hs-move">
          <SpreadHand x={100} y={110} />
          <SpreadHand x={180} y={110} flip />
        </g>
      );
    default:
      return <FlatHand x={140} y={100} />;
  }
}

function Diver() {
  return (
    <g opacity="0.9">
      <circle cx="140" cy="118" r="28" fill="#12343c" stroke="#8fd9cf" strokeWidth="2.5" />
      <path d="M116 114h48" stroke="#8fd9cf" strokeWidth="3" />
      <ellipse cx="140" cy="122" rx="16" ry="9" fill="none" stroke="#d7fff8" strokeWidth="2.5" />
      <path d="M96 168c16-22 72-22 88 0" fill="none" stroke="#8fd9cf" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function FlatHand({
  x,
  y,
  rotate = 0,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M0 18c-2 16 4 28 0 36" stroke={skin} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path
        fill={skin}
        stroke={line}
        strokeWidth="1"
        d="M-13-6c-1-18-2-36 0-48 1-6 6-8 8-2l2 22 1-24c1-6 7-7 8-1l1 26 2-20c1-6 7-6 8 0l-1 24c6 2 12 10 10 18-4 12-16 16-28 12-8-2-12-6-12-7z"
      />
      <path d="M-2-20v-18M6-16v-20" stroke={line} strokeWidth="1.2" opacity="0.45" />
      <path fill={skin} stroke={line} strokeWidth="1" d="M-12-2c-12 2-18-6-16-14 4-6 12-4 16 2z" />
    </g>
  );
}

function SpreadHand({
  x,
  y,
  rotate = 0,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  flip?: boolean;
}) {
  const fingers = [-20, -7, 6, 18];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M0 16v28" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="0" cy="4" rx="18" ry="14" fill={skin} stroke={line} strokeWidth="1" />
      {fingers.map((fx, i) => (
        <rect
          key={fx}
          x={fx - 3.5}
          y={-52}
          width="7"
          height="42"
          rx="3.5"
          fill={skin}
          stroke={line}
          strokeWidth="1"
          transform={`rotate(${(i - 1.5) * 16} ${fx} 0)`}
        />
      ))}
      <path fill={skin} stroke={line} strokeWidth="1" d="M-16 2c-14 2-18-8-14-14 5-4 12 0 14 6z" />
    </g>
  );
}

function Fist({
  x,
  y,
  rotate = 0,
  flip = false,
  fingersDown = false,
}: {
  x: number;
  y: number;
  rotate?: number;
  flip?: boolean;
  fingersDown?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 16v26" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="2" cy="2" rx="20" ry="16" fill={skin} stroke={line} strokeWidth="1" />
      {fingersDown ? (
        <g className="hs-fingers">
          {[-12, -4, 4, 12].map((fx) => (
            <path key={fx} d={`M${fx} 10c0 16 1 26 0 32`} stroke={skin} strokeWidth="5" strokeLinecap="round" />
          ))}
        </g>
      ) : (
        <path d="M-10-6c2-8 8-10 12-4" stroke={line} strokeWidth="1.4" fill="none" opacity="0.5" />
      )}
      <path fill={skin} stroke={line} strokeWidth="1" d="M-16 0c-10 1-14-6-10-12 4-4 10-1 12 4z" />
    </g>
  );
}

function Claw({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M0 18v28" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="0" cy="6" rx="18" ry="16" fill={skin} stroke={line} strokeWidth="1" />
      <path d="M-4-8c-2-22 2-32 8-36" stroke={skin} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M8-6c6-18 14-26 18-28" stroke={skin} strokeWidth="7" fill="none" strokeLinecap="round" />
    </g>
  );
}

function OpenHand({ x, y, rotate = 0, flip = false }: { x: number; y: number; rotate?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${flip ? -1 : 1} 1)`}>
      <path
        fill={skin}
        stroke={line}
        strokeWidth="1"
        d="M-6 20c-16-4-28-24-20-40 6-10 18-8 24 2 2-14 10-22 20-18 8 4 10 16 6 28 6-8 16-8 20 0 4 10-2 20-12 24-2 10-10 16-22 16-6 0-12-4-16-12z"
      />
    </g>
  );
}

function Dome({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M0 20v24" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <path fill={skin} stroke={line} strokeWidth="1" d="M-28 8c0-28 14-44 28-44s28 16 28 44c-8 8-18 12-28 12s-20-4-28-12z" />
    </g>
  );
}

function PointHand({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 16v28" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="0" cy="6" rx="16" ry="14" fill={skin} stroke={line} strokeWidth="1" />
      <rect x="-4" y="-48" width="8" height="46" rx="4" fill={skin} stroke={line} strokeWidth="1" />
    </g>
  );
}

function Pinch({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 14v26" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="4" cy="6" rx="16" ry="13" fill={skin} stroke={line} strokeWidth="1" />
      <path d="M-2-2c-2-16 6-28 10-30" stroke={skin} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M8 0c8-14 16-18 18-16" stroke={skin} strokeWidth="6" fill="none" strokeLinecap="round" />
    </g>
  );
}
