import type { Species } from "../types";

export function Silhouette({ species, className = "" }: { species: Species; className?: string }) {
  const fill = `hsl(${species.hue} 55% 62%)`;
  const wash = `hsl(${species.hue} 40% 28%)`;

  return (
    <div
      className={`silhouette ${className}`}
      style={{
        background: `radial-gradient(ellipse at 40% 35%, hsl(${species.hue} 50% 42% / 0.55), ${wash} 70%)`,
      }}
    >
      <svg viewBox="0 0 240 140" className="silhouette__svg" aria-hidden="true">
        {species.silhouette === "shark" && (
          <path
            fill={fill}
            d="M20 78c30-28 70-40 118-32 28 4 48 18 62 22-8 10-28 18-48 20-6 14-18 24-34 22-8-14-22-18-40-16-22 2-40-2-58-16z"
          />
        )}
        {species.silhouette === "ray" && (
          <path
            fill={fill}
            d="M120 40c40 8 78 28 96 48-30 8-62 10-96 10S54 96 24 88c18-20 56-40 96-48zm-4 48v36"
            stroke={fill}
            strokeWidth="6"
          />
        )}
        {species.silhouette === "turtle" && (
          <g fill={fill}>
            <ellipse cx="120" cy="72" rx="48" ry="34" />
            <ellipse cx="168" cy="64" rx="18" ry="14" />
            <path d="M78 54c-18-10-34-8-42-2 6 12 18 18 34 20zM78 92c-16 8-30 6-38 0 8-10 18-14 36-12zM158 50c14-16 30-18 40-12-4 14-14 22-32 24zM158 96c12 14 28 16 40 8-8-12-18-18-36-16z" />
          </g>
        )}
        {species.silhouette === "eel" && (
          <path
            fill={fill}
            d="M30 90c20-40 50-55 80-48 22 6 30 24 48 22 20-2 36-18 52-10-10 28-36 40-62 36-24-4-34-20-52-18-20 2-40 18-66 18z"
          />
        )}
        {species.silhouette === "octopus" && (
          <g fill={fill}>
            <circle cx="120" cy="52" r="32" />
            <path d="M92 72c-10 18-22 34-28 48M108 78c-4 22-8 40-6 52M132 78c4 22 8 40 6 52M148 72c10 18 22 34 28 48M100 70c-18 8-34 8-44 4M140 70c18 8 34 8 44 4" stroke={fill} strokeWidth="8" fill="none" strokeLinecap="round" />
          </g>
        )}
        {species.silhouette === "jelly" && (
          <g fill={fill}>
            <path d="M70 58c0-30 22-48 50-48s50 18 50 48H70z" />
            <path d="M86 58c-2 28 0 48 4 62M108 60c2 30 0 50-2 64M132 60c-2 28 2 50 4 64M154 58c2 28 0 48-4 62" stroke={fill} strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        )}
        {species.silhouette === "mammal" && (
          <path
            fill={fill}
            d="M36 80c28-36 70-48 112-36 24 6 40 22 52 20-6 16-24 24-44 28l8 22c-18-4-28-16-36-22-24 4-52 2-76-8-8-16-14-22-16-4z"
          />
        )}
        {species.silhouette === "reef" && (
          <path
            fill={fill}
            d="M40 78c18-24 40-36 68-34 18 2 28 12 42 8 14-4 24-2 34 8-12 14-28 20-46 18-8 16-24 28-44 26-16-18-30-20-42-8-6-8-10-12-12-18z"
          />
        )}
        <circle className="silhouette__eye" cx="168" cy="64" r="3.5" fill="#021a24" opacity="0.55" />
      </svg>
      <div className="silhouette__bubbles" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
