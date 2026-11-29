import type { Species } from "../types";

const ink = "#07141a";

function Eye({ cx, cy, r = 5.5 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#f7fbff" />
      <circle cx={cx + r * 0.28} cy={cy} r={r * 0.48} fill={ink} />
    </g>
  );
}

function Shark({
  body,
  belly,
  hammer = false,
  whale = false,
}: {
  body: string;
  belly: string;
  hammer?: boolean;
  whale?: boolean;
}) {
  return (
    <g>
      <path
        fill={body}
        d="M48 92 16 52l22 34L18 124l34-24c36 28 100 32 156 16 28-8 52-8 70-16-12-8-30-16-48-20-6-22-22-40-52-46C130 26 78 48 48 92z"
      />
      <path fill={body} d="M18 92 4 70l16 10L6 118l16-14z" />
      <path fill={belly} d="M86 102c36 16 90 16 132 4-10 8-36 14-62 12-28-2-52-6-70-16z" />
      <path fill={body} d="M128 62 146 24l26 42z" />
      <path fill={body} d="M168 106 214 142 162 116z" />
      <path d="M210 78v24" stroke={ink} strokeWidth="2" opacity="0.28" strokeLinecap="round" />
      {hammer ? (
        <g>
          <rect x="248" y="58" width="22" height="62" rx="11" fill={body} />
          <Eye cx={270} cy={70} r={4} />
          <Eye cx={270} cy={108} r={4} />
        </g>
      ) : (
        <Eye cx={236} cy={80} r={whale ? 6 : 5} />
      )}
      {whale &&
        [
          [110, 78],
          [136, 70],
          [154, 96],
          [176, 74],
          [196, 98],
          [128, 100],
          [168, 108],
          [200, 84],
        ].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="#e8f4f2" />)}
    </g>
  );
}

export function Creature({ species, className = "" }: { species: Species; className?: string }) {
  return (
    <div className={`art ${className}`}>
      <svg viewBox="0 0 320 180" className="art__svg" role="img" aria-label={species.commonName}>
        <Scene id={species.id} />
      </svg>
    </div>
  );
}

function Scene({ id }: { id: string }) {
  switch (id) {
    case "reef-shark":
      return <Shark body="#8ea4b4" belly="#d5e2ea" />;
    case "hammerhead":
      return <Shark body="#6e8494" belly="#c5d5df" hammer />;
    case "whale-shark":
      return <Shark body="#3d6f86" belly="#d7ecea" whale />;
    case "green-turtle":
      return <Turtle shell="#2f9e6a" skin="#c6e37a" scutes="#1f7a4e" />;
    case "hawksbill":
      return <Turtle shell="#c9843a" skin="#e7c27a" scutes="#8a5520" beak />;
    case "manta-ray":
      return (
        <g>
          <path fill="#24343f" d="M36 104c40-48 100-58 150-40 28 10 52 8 74 0-8 18-6 28 4 40-28 16-64 22-100 16C112 126 70 122 36 104z" />
          <path fill="#e7eef2" d="M120 96c28-8 58-4 78 12-24 6-50 6-74-2-4-4-4-8-4-10z" />
          <path fill="#24343f" d="M214 78c10-22 24-26 28-8-8 4-16 12-20 22zM236 74c12-16 24-16 26-4-8 2-16 10-20 18z" />
          <path d="M70 112c-8 18-6 32 2 42" stroke="#24343f" strokeWidth="5" fill="none" strokeLinecap="round" />
          <Eye cx={250} cy={96} r={4} />
        </g>
      );
    case "eagle-ray":
      return (
        <g>
          <path fill="#2c3d52" d="M40 108c36-46 96-58 148-40 26 8 48 8 68 0-6 16-2 26 8 36-26 14-60 20-96 14-48-6-92-6-128-10z" />
          {[
            [148, 92],
            [176, 86],
            [198, 98],
            [164, 108],
            [214, 90],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#f4f7fb" />
          ))}
          <path d="M64 116c-6 16-4 30 4 40" stroke="#2c3d52" strokeWidth="4" fill="none" strokeLinecap="round" />
          <Eye cx={236} cy={92} r={4} />
        </g>
      );
    case "stingray":
      return (
        <g>
          <path fill="#c4a36a" d="M78 100c22-36 70-48 112-36 22 6 40 4 54-4-4 16 0 26 8 34-18 14-46 20-74 16-36-4-74-4-100-10z" />
          <path fill="#ead7aa" d="M150 92c24-4 44 2 52 14-20 6-40 4-54-6z" />
          <path d="M70 108c-10 16-8 30 0 42" stroke="#8a6a38" strokeWidth="4" fill="none" strokeLinecap="round" />
          <Eye cx={224} cy={90} r={4} />
        </g>
      );
    case "moray-eel":
      return (
        <g>
          <path fill="#3e6b45" d="M24 118c28-8 40-36 62-48 24-14 36-8 58 2 18 8 28 28 48 26 22-2 30-24 52-28 16-2 28 8 40 8-6 16-24 22-40 18-22-6-28-24-46-22-20 2-28 22-48 26-28 6-40-10-62-4-16 4-28 18-40 28-8 6-16 4-24-6z" />
          <path fill="#d7efe0" d="M250 78c18 2 28 10 30 18-14 2-26-2-34-10-2-4 0-8 4-8z" />
          <path d="M262 84c6 4 10 4 16 2" stroke="#07141a" strokeWidth="1.4" />
          <Eye cx={236} cy={80} r={4} />
        </g>
      );
    case "octopus":
      return (
        <g fill="#7a4e86">
          <path d="M118 78c0-28 18-48 42-48s42 20 42 48c0 10-4 18-10 24 8 6 12 16 10 26-10-6-16-6-22-2-2 10 2 20 8 28-12-4-16-8-18-16-4 12-2 22 2 32-12-8-16-16-16-26 0 12-6 22-14 30-6-12-4-24 0-34-8 6-18 6-26 0 2-10 8-18 14-24-8-4-14-12-14-22z" />
          <Eye cx={146} cy={70} r={6} />
          <Eye cx={174} cy={70} r={6} />
        </g>
      );
    case "cuttlefish":
      return (
        <g>
          <path fill="#d7b56a" d="M70 96c20-36 70-52 130-40 28 6 48 8 62 2-8 22-28 36-52 42-36 10-96 8-140-4z" />
          <path fill="#f0d48a" d="M118 78c28-6 60-2 86 10-20 8-48 10-78 4-8-4-10-10-8-14z" />
          <path fill="#d7b56a" d="M86 70c-6 10-4 22 4 28 2-12 0-22-4-28zM96 112c-8 8-6 18 0 24 4-10 2-18 0-24z" />
          <Eye cx={214} cy={78} r={7} />
          <path d="M200 78h-10" stroke="#5c4630" strokeWidth="2" />
        </g>
      );
    case "lobster":
      return (
        <g fill="#d65a2a">
          <path d="M150 70h70c10 0 16 10 12 20l-8 16c-4 8-14 12-24 10H150c-16 0-28-10-28-24S134 70 150 70z" />
          <path d="M118 78c-20-6-36 4-40 16 10 4 22 2 32-4 4 8 2 16-2 22 12-2 20-10 22-20z" />
          <path d="M214 74c16-18 36-16 42-4-12 2-22 10-28 20z" />
          <path d="M150 118h8v16h-8zM168 118h8v18h-8zM186 118h8v16h-8zM204 116h8v14h-8z" />
          <path d="M168 62c-2-24 6-36 8-44M188 60c4-22 14-34 18-42" stroke="#d65a2a" strokeWidth="3" fill="none" />
          <circle cx="196" cy="84" r="3" fill={ink} />
        </g>
      );
    case "lionfish":
      return (
        <g>
          <path fill="#f4f1ea" d="M70 96c30-24 80-30 140-16 20 4 40 2 58-8-10 16-28 24-48 26-8 18-28 28-50 26-40-4-78-6-100-28z" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${118 + i * 16} 78  ${124 + i * 16} ${28 - (i % 2) * 8} ${136 + i * 14} 82`} fill="#e23b3b" />
          ))}
          {[0, 1, 2].map((i) => (
            <path key={`b${i}`} d={`M${150 + i * 22} 70h28`} stroke="#e23b3b" strokeWidth="7" />
          ))}
          <path fill="#e23b3b" d="M78 90 36 70l40-4zM78 104 34 118l44-6z" />
          <Eye cx={236} cy={86} r={4.5} />
        </g>
      );
    case "scorpionfish":
      return (
        <g>
          <path fill="#8d6a45" d="M64 108c22-34 70-48 120-36 28 6 52 4 74-6-6 20-8 28-4 40 10 6 16 16 10 26-28 8-60 16-96 10-40-6-78-8-104-34z" />
          <path fill="#c4a078" d="M120 86c20-8 46-6 64 6-18 6-40 8-60 2z" />
          <path fill="#6e5032" d="M140 70 150 42l16 30zM168 66l8-24 14 28zM196 68l6-18 12 22z" />
          <Eye cx={248} cy={90} r={4} />
        </g>
      );
    case "pufferfish":
      return (
        <g>
          <ellipse cx="168" cy="92" rx="70" ry="48" fill="#f0c14a" />
          <path fill="#f0c14a" d="M214 78c24 2 36 12 40 24-16 4-30 2-42-6z" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 1.4 - 0.4;
            const x = 168 + Math.cos(a) * 62;
            const y = 92 + Math.sin(a) * 40;
            return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * 12} y2={y + Math.sin(a) * 12} stroke="#c9842a" strokeWidth="3" strokeLinecap="round" />;
          })}
          <Eye cx={210} cy={82} r={5} />
          <path d="M228 96h16" stroke={ink} strokeWidth="2" />
        </g>
      );
    case "triggerfish":
      return (
        <g>
          <path fill="#3aa0c8" d="M78 96c16-32 64-46 112-34 22 6 40 6 54-2-4 18-6 26 2 36 8 4 12 14 6 24-26 10-58 16-90 10-36-6-68-12-84-34z" />
          <path fill="#f2d15a" d="M150 78c22-4 40 2 48 14-20 4-36 2-48-8z" />
          <path fill="#1f6e8a" d="M132 62 146 28l10 36z" />
          <path fill="#1f6e8a" d="M70 90 28 78l40 2z" />
          <Eye cx={214} cy={84} r={4.4} />
        </g>
      );
    case "grouper":
      return (
        <g>
          <path fill="#6a7d55" d="M48 100c24-36 80-52 140-36 28 8 48 6 66-4-2 22 4 34 2 48 16 6 22 20 8 32-36 14-78 20-120 10C96 140 60 128 48 100z" />
          <path fill="#d7c4a2" d="M210 86c22 0 36 10 42 20-20 8-36 6-48-4-2-6 0-12 6-16z" />
          <path fill="#556846" d="M120 64 140 36l22 32z" />
          <Eye cx={230} cy={82} r={6} />
        </g>
      );
    case "barracuda":
      return (
        <g>
          <path fill="#c5d0d6" d="M18 92c40-10 90-16 150-8 36 4 62 2 86-8-2 10 6 16 4 24 10 2 16 8 10 16-28 6-64 10-100 6-46-4-96-8-150-30z" />
          <path fill="#8aa0aa" d="M20 92 4 78l16 8-14 16 14-10z" />
          <path d="M250 86h36" stroke={ink} strokeWidth="2" />
          <path d="M236 98c16 2 28 2 40 0" stroke="#9aa8b0" strokeWidth="3" />
          <Eye cx={268} cy={84} r={4} />
        </g>
      );
    case "clownfish":
      return (
        <g>
          <path fill="#f08a1f" d="M70 96c22-28 70-40 120-24 24 8 46 6 62-4-6 16-4 24 4 34-22 12-48 18-78 14-40-4-78-4-108-20z" />
          <path fill="#f4f7f8" d="M150 70c6 18 6 36 0 52h-14c-4-18-4-36 0-52zM188 68c5 18 5 38 0 54h-12c-4-18-4-36 0-54zM214 74c4 14 4 28 0 42h-10c-3-14-3-28 0-42z" />
          <path fill="#f08a1f" d="M78 88 36 74l38 0z" />
          <Eye cx={236} cy={88} r={4.2} />
        </g>
      );
    case "seahorse":
      return (
        <g fill="#e0a15a">
          <path d="M168 28c18 0 28 12 24 26-4 10-16 14-16 26 0 8 8 12 8 22 0 16-14 28-30 32-6 10-2 22 6 28-16 2-28-8-30-20-2-10 4-16 4-24 0-14-16-20-18-36 0-18 10-28 24-32 6-8 16-22 28-22z" />
          <path d="M150 150c-16 8-28 6-36-2 12-6 24-6 36-2z" fill="#c4843e" />
          <Eye cx={186} cy={48} r={4} />
          <path d="M196 58c10 2 16 8 14 12" stroke="#c4843e" strokeWidth="3" fill="none" />
        </g>
      );
    case "nudibranch":
      return (
        <g>
          <path fill="#f3f6f8" d="M96 112c20-20 50-28 86-22 24 4 40 2 52-6-4 16-8 22-4 32 8 4 10 12 4 18-22 8-48 12-74 6-28-6-48-12-64-28z" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse key={i} cx={130 + i * 16} cy={86 - (i % 2) * 8} rx="6" ry="12" fill={i % 2 ? "#e23b6a" : "#f0a43a"} />
          ))}
          <path d="M210 92c8-10 16-12 22-8M222 100c8-6 14-6 18-2" stroke="#e23b6a" strokeWidth="3" fill="none" />
          <Eye cx={214} cy={100} r={2.4} />
        </g>
      );
    case "jellyfish":
      return (
        <g>
          <path fill="#e7f6ff" opacity="0.95" d="M96 78c0-32 28-52 64-52s64 20 64 52z" />
          <path fill="#b9dff5" d="M112 78c6-16 22-26 48-26s42 10 48 26z" />
          {[-40, -20, 0, 20, 40].map((x) => (
            <path key={x} d={`M${160 + x} 78c${x / 8} 28 ${-x / 10} 48 0 70`} stroke="#d5eefc" strokeWidth="4" fill="none" strokeLinecap="round" />
          ))}
        </g>
      );
    case "dolphin":
      return (
        <g>
          <path fill="#9aa8b5" d="M24 108c36-34 92-48 150-32 28 8 52 8 74 0-6 14-22 22-40 26l14 22-28-12c-22 8-48 10-74 4-28-6-58-8-84-4-6-10-10-12-12-4z" />
          <path fill="#d5dde3" d="M90 104c40 8 86 6 120-6-8 12-36 16-70 14-22-2-38-4-50-8z" />
          <path fill="#9aa8b5" d="M120 74 138 42l22 36z" />
          <Eye cx={214} cy={86} r={4} />
          <path d="M248 96c8 2 14 1 20-2" stroke="#6e7c88" strokeWidth="2" />
        </g>
      );
    case "sea-lion":
      return (
        <g>
          <path fill="#8d6244" d="M70 108c20-30 60-40 100-28 16 4 28 2 40-4 4 14 0 24-8 32 16 8 22 20 12 32-28 8-60 12-90 6-24-6-46-8-54-38z" />
          <ellipse cx="214" cy="92" rx="28" ry="20" fill="#a87858" />
          <path fill="#8d6244" d="M96 120c-20 10-30 8-38 0 12-2 24-2 38 6zM188 124c18 12 34 10 44 2-14-2-28 0-44 6z" />
          <Eye cx={228} cy={88} r={3.4} />
          <path d="M240 96c6 4 8 4 12 2" stroke={ink} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${232 + i * 4} 94  ${250 + i * 6} ${88 + i * 2}`} stroke="#3a2a22" strokeWidth="1.2" />
          ))}
        </g>
      );
    case "napoleon":
      return (
        <g>
          <path fill="#2f8f78" d="M56 104c28-40 90-56 150-36 22 8 40 8 52 0 0 20 8 30 4 44 14 8 16 22 4 32-34 16-80 22-122 10-46-10-70-22-88-50z" />
          <path fill="#1f6b58" d="M188 62c22-18 48-16 60-4-22 2-40 8-60 18z" />
          <path fill="#d9c2a0" d="M230 86c20 2 32 12 34 22-16 6-30 4-40-4 0-8 2-14 6-18z" />
          <Eye cx={236} cy={78} r={5} />
        </g>
      );
    case "frogfish":
      return (
        <g>
          <path fill="#c46a3a" d="M108 118c8-34 40-52 78-40 16 6 28 4 36-2-2 16 6 26 4 36 14 8 16 20 6 30-22 12-50 16-76 8-20-6-40-14-48-32z" />
          <path fill="#e8d2a8" d="M150 96c16-6 34-2 44 10-16 6-32 6-46-2z" />
          <path d="M168 70c-4-20 6-32 4-46" stroke="#c46a3a" strokeWidth="3" fill="none" />
          <circle cx="170" cy="22" r="5" fill="#f2e2c4" />
          <path fill="#c46a3a" d="M120 124c-8 10-6 18 2 22 4-8 4-16-2-22zM196 126c10 8 18 6 22-2-8-2-16-2-22 2z" />
          <Eye cx={196} cy={96} r={4} />
        </g>
      );
    case "anthias":
      return (
        <g>
          {[
            { x: 0, y: 8, fill: "#f08a6a" },
            { x: 70, y: -6, fill: "#e4567a" },
            { x: 132, y: 16, fill: "#f3a06a" },
          ].map((f) => (
            <g key={f.x} transform={`translate(${f.x} ${f.y})`}>
              <path fill={f.fill} d="M20 90c16-16 40-18 62-8 8 4 16 2 20-4-4 10 0 16 0 22-14 6-30 8-46 4-16-4-28-6-36-14z" />
              <path fill={f.fill} d="M24 86 8 74l14 4z" />
              <Eye cx={78} cy={82} r={3} />
            </g>
          ))}
        </g>
      );
    default:
      return (
        <path fill="#7ee8d8" d="M40 96c30-28 90-36 150-16 24 8 44 6 60-6-8 18-6 28 4 38-24 14-52 18-84 12-40-6-90-8-130-28z" />
      );
  }
}

function Turtle({ shell, skin, scutes, beak = false }: { shell: string; skin: string; scutes: string; beak?: boolean }) {
  return (
    <g>
      <ellipse cx="150" cy="96" rx="58" ry="36" fill={shell} />
      <path d={`M150 64v64M112 86h78M122 72c20 10 40 10 62 0M122 112c20-8 40-8 62 0`} stroke={scutes} strokeWidth="2" fill="none" />
      <ellipse cx="214" cy="86" rx="22" ry="14" fill={skin} />
      {beak && <path d="M232 82 248 88 232 94" fill="#f2e2b0" />}
      <path fill={skin} d="M118 70c-22-16-40-12-48-2 12 8 26 14 42 16zM116 118c-20 14-38 12-46 2 12-6 26-10 44-12z" />
      <path fill={skin} d="M176 70c16-20 36-24 46-14-8 12-20 20-40 24zM174 122c14 16 34 18 46 8-10-10-24-16-42-16z" />
      <Eye cx={224} cy={84} r={3.2} />
    </g>
  );
}
