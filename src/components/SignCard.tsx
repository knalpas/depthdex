import type { HandSign, SignConsensus } from "../types";
import { SignPlacement } from "./SignPlacement";

const CONSENSUS: Record<SignConsensus, { label: string; note: string }> = {
  universal: { label: "Widely used", note: "Understood by most divers worldwide." },
  common: { label: "Common", note: "Used by many dive centres, but agree on it in the briefing." },
  regional: { label: "Varies", note: "No single standard. Check with your guide before the dive." },
};

export function SignCard({ sign, compact = false }: { sign: HandSign; compact?: boolean }) {
  const consensus = CONSENSUS[sign.consensus];
  return (
    <div className={`sign-card ${compact ? "sign-card--compact" : ""}`}>
      <div className="sign-card__figure">
        <SignPlacement place={sign.place} size={compact ? 96 : 140} />
      </div>
      <div className="sign-card__body">
        <div className="sign-card__head">
          <h3>{sign.name}</h3>
          <span className={`consensus consensus--${sign.consensus}`} title={consensus.note}>
            {consensus.label}
          </span>
        </div>
        <ol className="steps">
          <li>
            <span className="steps__label">Hand</span>
            <span>{sign.hand}</span>
          </li>
          <li>
            <span className="steps__label">Where</span>
            <span>{sign.placeLabel}</span>
          </li>
          <li>
            <span className="steps__label">Move</span>
            <span>{sign.move}</span>
          </li>
        </ol>
        {!compact && sign.variant && <p className="sign-card__variant">Variation: {sign.variant}</p>}
        {!compact && <p className="sign-card__note">{consensus.note}</p>}
      </div>
    </div>
  );
}
