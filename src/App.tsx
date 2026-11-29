import { useEffect, useState, type CSSProperties } from "react";
import { AREAS, getArea } from "./data/areas";
import { SPECIES, getSpecies, searchSpecies, speciesInArea } from "./data/species";
import { Creature } from "./components/Creature";
import { HandSignDemo } from "./components/HandSignDemo";
import { useSightings } from "./hooks/useSightings";
import { parseHash, toHash } from "./router";
import type { DiveAreaId, Species, View } from "./types";
import "./App.css";

function dangerLabel(d: Species["danger"]) {
  if (d === "harmless") return "Harmless";
  if (d === "caution") return "Caution";
  return "Hazard";
}

const BACK_KEY = "depthdex-back";

export default function App() {
  const [view, setView] = useState<View>(() => parseHash());
  const [query, setQuery] = useState(() => {
    const initial = parseHash();
    return initial.name === "search" ? initial.q : "";
  });
  const sightings = useSightings();

  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setView(next);
      if (next.name === "search") setQuery(next.q);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = (next: View, mode: "push" | "replace" = "push") => {
    if (next.name !== "species") sessionStorage.removeItem(BACK_KEY);
    const hash = toHash(next);
    if (mode === "replace") {
      history.replaceState(null, "", hash);
      setView(next);
      window.scrollTo({ top: 0 });
      return;
    }
    if (window.location.hash !== hash) window.location.hash = hash.slice(1);
    else setView(next);
  };

  const goHome = () => go({ name: "home" });
  const goAreas = () => go({ name: "areas" });
  const goArea = (id: DiveAreaId) => go({ name: "area", id });
  const goSpecies = (id: string) => {
    sessionStorage.setItem(BACK_KEY, window.location.hash || "#/");
    go({ name: "species", id });
  };
  const goIdentify = () => go({ name: "identify" });
  const goBack = (fallback: View) => {
    const stored = sessionStorage.getItem(BACK_KEY);
    if (stored) {
      sessionStorage.removeItem(BACK_KEY);
      if (window.location.hash !== stored) window.location.hash = stored.slice(1);
      else setView(parseHash(stored));
      return;
    }
    go(fallback);
  };

  const onSearch = (value: string) => {
    setQuery(value);
    const trimmed = value.trim();
    const onSearchPage = window.location.hash.startsWith("#/search");
    if (trimmed) go({ name: "search", q: trimmed }, onSearchPage ? "replace" : "push");
    else if (onSearchPage) go({ name: "home" }, "replace");
  };

  return (
    <div className="app">
      <div className="sea-bg" aria-hidden="true" />
      <header className="topbar">
        <button type="button" className="brand" onClick={goHome} aria-label="Depthdex home">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__name">Depthdex</span>
        </button>
        <nav className="topbar__nav">
          <button type="button" className={view.name === "areas" || view.name === "area" ? "is-active" : ""} onClick={goAreas}>
            Areas
          </button>
          <button type="button" className={view.name === "identify" ? "is-active" : ""} onClick={goIdentify}>
            Identify
          </button>
        </nav>
        <label className="search">
          <span className="visually-hidden">Search species</span>
          <input
            value={query}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search fish, signs…"
            type="search"
          />
        </label>
      </header>

      <main>
        {view.name === "home" && (
          <Home
            sightingCount={sightings.count}
            total={SPECIES.length}
            onExplore={goAreas}
            onArea={goArea}
            onIdentify={goIdentify}
            onSpecies={goSpecies}
          />
        )}
        {view.name === "areas" && <AreasView onArea={goArea} />}
        {view.name === "area" && (
          <AreaDetail
            areaId={view.id}
            sightings={sightings}
            onBack={goAreas}
            onSpecies={goSpecies}
          />
        )}
        {view.name === "species" && (
          <SpeciesDetail
            speciesId={view.id}
            sightings={sightings}
            onBack={() => {
              const sp = getSpecies(view.id);
              goBack(sp?.areas[0] ? { name: "area", id: sp.areas[0] } : { name: "areas" });
            }}
            onArea={goArea}
            onSpecies={goSpecies}
          />
        )}
        {view.name === "identify" && <IdentifyView />}
        {view.name === "search" && (
          <SearchView
            q={view.q}
            sightings={sightings}
            onSpecies={goSpecies}
            onClear={() => {
              setQuery("");
              go({ name: "home" }, "replace");
            }}
          />
        )}
      </main>

      <footer className="footer">
        <p>
          Depthdex · diving hand signs for reef life · {sightings.count}/{SPECIES.length} logged
        </p>
      </footer>
    </div>
  );
}

function Home({
  sightingCount,
  total,
  onExplore,
  onArea,
  onIdentify,
  onSpecies,
}: {
  sightingCount: number;
  total: number;
  onExplore: () => void;
  onArea: (id: DiveAreaId) => void;
  onIdentify: () => void;
  onSpecies: (id: string) => void;
}) {
  const featured = SPECIES.filter((s) =>
    ["manta-ray", "green-turtle", "reef-shark", "octopus"].includes(s.id),
  );

  return (
    <>
      <section className="hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__rays" aria-hidden="true" />
        <div className="hero__copy">
          <p className="eyebrow">Field guide</p>
          <h1 className="hero__title">Reef life, signed underwater.</h1>
          <p className="hero__lede">
            A diving Pokédex of fish and marine animals — each with the hand signal your buddy needs to see them too.
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onExplore}>
              Dive by area
            </button>
            <button type="button" className="btn btn--ghost" onClick={onIdentify}>
              Photo ID soon
            </button>
          </div>
          <p className="hero__log">
            Logbook <strong>{sightingCount}</strong> / {total}
          </p>
        </div>
        <div className="hero__visual">
          <Creature species={SPECIES.find((s) => s.id === "green-turtle")!} className="art--hero" />
          <Creature species={SPECIES.find((s) => s.id === "manta-ray")!} className="art--hero art--hero-ray" />
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Learn the signs</h2>
          <p>Four classics every buddy pair should know cold.</p>
        </div>
        <div className="feature-row">
          {featured.map((sp, i) => (
            <button
              key={sp.id}
              type="button"
              className="feature-card"
              style={{ animationDelay: `${0.08 * i}s` }}
              onClick={() => onSpecies(sp.id)}
            >
              <Creature species={sp} />
              <div className="feature-card__body">
                <h3>{sp.commonName}</h3>
                <p>{sp.handSign.name}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section section--tight">
        <div className="section__head">
          <h2>Pick your sea</h2>
          <p>Browse species you are likely to meet on each trip.</p>
        </div>
        <div className="area-strip">
          {AREAS.map((area) => (
            <button
              key={area.id}
              type="button"
              className="area-chip"
              style={{ "--water": area.water, "--accent": area.accent } as CSSProperties}
              onClick={() => onArea(area.id)}
            >
              <span>{area.name}</span>
              <small>{area.region}</small>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

function AreasView({ onArea }: { onArea: (id: DiveAreaId) => void }) {
  return (
    <section className="section page-enter">
      <div className="section__head">
        <h2>Dive areas</h2>
        <p>Choose a region to see the animals and the signs that go with them.</p>
      </div>
      <div className="area-grid">
        {AREAS.map((area, i) => {
          const count = speciesInArea(area.id).length;
          return (
            <button
              key={area.id}
              type="button"
              className="area-panel"
              style={
                {
                  "--water": area.water,
                  "--accent": area.accent,
                  animationDelay: `${0.05 * i}s`,
                } as CSSProperties
              }
              onClick={() => onArea(area.id)}
            >
              <div className="area-panel__wash" />
              <div className="area-panel__body">
                <h3>{area.name}</h3>
                <p className="area-panel__region">{area.region}</p>
                <p>{area.blurb}</p>
                <span className="area-panel__count">{count} species</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function AreaDetail({
  areaId,
  sightings,
  onBack,
  onSpecies,
}: {
  areaId: DiveAreaId;
  sightings: ReturnType<typeof useSightings>;
  onBack: () => void;
  onSpecies: (id: string) => void;
}) {
  const area = getArea(areaId);
  if (!area) return null;
  const list = speciesInArea(areaId);

  return (
    <section className="section page-enter">
      <button type="button" className="back" onClick={onBack}>
        ← All areas
      </button>
      <div
        className="area-hero"
        style={{ "--water": area.water, "--accent": area.accent } as CSSProperties}
      >
        <p className="eyebrow">{area.region}</p>
        <h2>{area.name}</h2>
        <p>{area.blurb}</p>
      </div>
      <div className="species-grid">
        {list.map((sp, i) => (
          <SpeciesTile
            key={sp.id}
            species={sp}
            logged={sightings.has(sp.id)}
            delay={i}
            onClick={() => onSpecies(sp.id)}
          />
        ))}
      </div>
    </section>
  );
}

function SpeciesTile({
  species,
  logged,
  delay,
  onClick,
}: {
  species: Species;
  logged: boolean;
  delay: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`species-tile ${logged ? "is-logged" : ""}`}
      style={{ animationDelay: `${0.04 * delay}s` }}
      onClick={onClick}
    >
      <Creature species={species} />
      <div className="species-tile__body">
        <div className="species-tile__top">
          <h3>{species.commonName}</h3>
          {logged && <span className="pill pill--logged">Logged</span>}
        </div>
        <p className="species-tile__sci">{species.scientificName}</p>
        <p className="species-tile__sign">{species.handSign.name}</p>
        <span className={`pill pill--${species.danger}`}>{dangerLabel(species.danger)}</span>
      </div>
    </button>
  );
}

function SpeciesDetail({
  speciesId,
  sightings,
  onBack,
  onArea,
  onSpecies,
}: {
  speciesId: string;
  sightings: ReturnType<typeof useSightings>;
  onBack: () => void;
  onArea: (id: DiveAreaId) => void;
  onSpecies: (id: string) => void;
}) {
  const sp = getSpecies(speciesId);
  if (!sp) return null;
  const logged = sightings.has(sp.id);
  const related = SPECIES.filter(
    (other) => other.id !== sp.id && other.areas.some((a) => sp.areas.includes(a)),
  ).slice(0, 4);

  return (
    <section className="section page-enter">
      <button type="button" className="back" onClick={onBack}>
        ← Back
      </button>
      <div className="detail">
        <div className="detail__visual">
          <Creature species={sp} className="art--hero" />
          <button
            type="button"
            className={`btn ${logged ? "btn--logged" : "btn--primary"} detail__log`}
            onClick={() => sightings.toggle(sp.id)}
          >
            {logged ? "Remove from logbook" : "Log this sighting"}
          </button>
        </div>
        <div className="detail__copy">
          <p className="eyebrow">Species</p>
          <h2>{sp.commonName}</h2>
          <p className="detail__sci">{sp.scientificName}</p>
          <p className="detail__about">{sp.about}</p>
          <dl className="meta">
            <div>
              <dt>Depth</dt>
              <dd>{sp.depthRange}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{sp.size}</dd>
            </div>
            <div>
              <dt>Risk</dt>
              <dd>
                <span className={`pill pill--${sp.danger}`}>{dangerLabel(sp.danger)}</span>
              </dd>
            </div>
          </dl>
          <p className="detail__tip">
            <strong>Buddy tip.</strong> {sp.tip}
          </p>
          <div className="detail__areas">
            {sp.areas.map((id) => {
              const area = getArea(id);
              if (!area) return null;
              return (
                <button key={id} type="button" className="area-chip area-chip--sm" onClick={() => onArea(id)}>
                  <span>{area.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="sign-panel">
        <div className="section__head">
          <h2>Diving hand sign</h2>
          <p>Common buddy signal. Show it, then point at the animal. Local guides sometimes use a slight variation.</p>
        </div>
        <HandSignDemo sign={sp.handSign} large />
      </div>

      {related.length > 0 && (
        <div className="section__head" style={{ marginTop: "2.5rem" }}>
          <h2>Also in these waters</h2>
          <p>Nearby entries worth knowing on the same trip.</p>
        </div>
      )}
      <div className="species-grid">
        {related.map((other, i) => (
          <SpeciesTile
            key={other.id}
            species={other}
            logged={sightings.has(other.id)}
            delay={i}
            onClick={() => onSpecies(other.id)}
          />
        ))}
      </div>
    </section>
  );
}

function IdentifyView() {
  const [preview, setPreview] = useState<string | null>(null);

  const onFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  return (
    <section className="section page-enter identify">
        <div className="section__head">
        <h2>Picture recognition</h2>
        <p>Photo matching is not built yet. You can preview a shot here; identification still happens in Areas and Search.</p>
      </div>
      <div className="identify__panel">
        <label className="identify__drop">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          {preview ? (
            <img src={preview} alt="Upload preview" className="identify__preview" />
          ) : (
            <div className="identify__placeholder">
              <span className="identify__icon" aria-hidden="true" />
              <strong>Add a fish photo</strong>
              <span>A preview only. Nothing is uploaded or identified.</span>
            </div>
          )}
        </label>
        <div className="identify__status" aria-live="polite">
          {preview ? (
            <p>Preview only. Match it yourself from the species list until recognition is added.</p>
          ) : (
            <p>No photo yet. Browse by area, or search a name or hand-sign.</p>
          )}
        </div>
      </div>
    </section>
  );
}

function SearchView({
  q,
  sightings,
  onSpecies,
  onClear,
}: {
  q: string;
  sightings: ReturnType<typeof useSightings>;
  onSpecies: (id: string) => void;
  onClear: () => void;
}) {
  const results = searchSpecies(q);
  return (
    <section className="section page-enter">
      <div className="section__head">
        <h2>Results for “{q.trim()}”</h2>
        <p>
          {results.length} match{results.length === 1 ? "" : "es"}{" "}
          <button type="button" className="text-link" onClick={onClear}>
            Clear
          </button>
        </p>
      </div>
      <div className="species-grid">
        {results.map((sp, i) => (
          <SpeciesTile
            key={sp.id}
            species={sp}
            logged={sightings.has(sp.id)}
            delay={i}
            onClick={() => onSpecies(sp.id)}
          />
        ))}
      </div>
      {results.length === 0 && <p className="empty">No species matched. Try “manta”, “turtle”, or “fin”.</p>}
    </section>
  );
}
