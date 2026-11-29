import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AREAS, getArea } from "./data/areas";
import { PHOTO_CREDITS } from "./data/photos";
import { SPECIES, dexNumber, getSpecies, matchesQuery, speciesInArea } from "./data/species";
import { Photo } from "./components/Photo";
import { SignCard } from "./components/SignCard";
import { useSightings } from "./hooks/useSightings";
import { parseHash, toHash } from "./router";
import type { DangerLevel, DiveAreaId, SignFamily, Species, View } from "./types";
import "./App.css";

type Sightings = ReturnType<typeof useSightings>;
type Nav = (view: View) => void;

const DANGER: Record<DangerLevel, string> = {
  harmless: "Harmless",
  caution: "Caution",
  hazard: "Hazard",
};

const FAMILIES: { id: SignFamily; label: string }[] = [
  { id: "shark", label: "Sharks" },
  { id: "ray", label: "Rays" },
  { id: "turtle", label: "Turtles" },
  { id: "mammal", label: "Mammals" },
  { id: "cephalopod", label: "Cephalopods" },
  { id: "fish", label: "Reef fish" },
  { id: "invertebrate", label: "Invertebrates" },
];

interface DexFilters {
  q: string;
  area: DiveAreaId | "all";
  loggedOnly: boolean;
}

export default function App() {
  const [view, setView] = useState<View>(() => parseHash());
  const [filters, setFilters] = useState<DexFilters>({ q: "", area: "all", loggedOnly: false });
  const sightings = useSightings();
  const pendingScroll = useRef<number | null>(0);

  useEffect(() => {
    const sync = () => {
      const state = history.state as { scrollY?: number } | null;
      pendingScroll.current = state?.scrollY ?? 0;
      setView(parseHash());
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  useLayoutEffect(() => {
    if (pendingScroll.current === null) return;
    window.scrollTo({ top: pendingScroll.current, behavior: "instant" });
    pendingScroll.current = null;
  }, [view]);

  useEffect(() => {
    const titles: Partial<Record<View["name"], string>> = {
      areas: "Dive areas",
      signs: "Hand signs",
      identify: "Identify",
      credits: "Photo credits",
    };
    let title = titles[view.name];
    if (view.name === "species") title = getSpecies(view.id)?.commonName;
    if (view.name === "area") title = getArea(view.id)?.name;
    document.title = title ? `${title} · Depthdex` : "Depthdex · Diving field guide";
  }, [view]);

  const go: Nav = (next) => {
    const hash = toHash(next);
    if (hash === window.location.hash) return;
    history.replaceState({ ...(history.state ?? {}), scrollY: window.scrollY }, "");
    history.pushState({ inApp: true, scrollY: 0 }, "", hash);
    pendingScroll.current = 0;
    setView(next);
  };

  const back = (fallback: View) => {
    if ((history.state as { inApp?: boolean } | null)?.inApp) history.back();
    else go(fallback);
  };

  const section =
    view.name === "area" ? "areas" : view.name === "species" ? "home" : view.name;

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar__inner">
          <a
            className="brand"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              go({ name: "home" });
            }}
          >
            <Logo />
            <span>Depthdex</span>
          </a>
          <nav className="nav" aria-label="Main">
            {(
              [
                ["home", "Species"],
                ["areas", "Areas"],
                ["signs", "Hand signs"],
                ["identify", "Identify"],
              ] as const
            ).map(([name, label]) => (
              <a
                key={name}
                href={toHash({ name })}
                className={section === name ? "is-active" : ""}
                aria-current={section === name ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go({ name });
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <span className="logcount" title="Species in your logbook">
            <CheckIcon /> {sightings.count}/{SPECIES.length}
          </span>
        </div>
      </header>

      <main className="main" key={toHash(view)}>
        {view.name === "home" && (
          <Dex filters={filters} setFilters={setFilters} sightings={sightings} go={go} />
        )}
        {view.name === "areas" && <AreasView go={go} sightings={sightings} />}
        {view.name === "area" && (
          <AreaView id={view.id} sightings={sightings} go={go} back={() => back({ name: "areas" })} />
        )}
        {view.name === "species" && (
          <SpeciesView id={view.id} sightings={sightings} go={go} back={() => back({ name: "home" })} />
        )}
        {view.name === "signs" && <SignsView go={go} />}
        {view.name === "identify" && <IdentifyView go={go} />}
        {view.name === "credits" && <CreditsView />}
      </main>

      <footer className="footer">
        <p>
          Hand signs for fish are not standardised by any training agency. Always agree on signals with
          your buddy and guide before the dive.
        </p>
        <p>
          Photos from Wikimedia Commons.{" "}
          <a
            href="#/credits"
            onClick={(e) => {
              e.preventDefault();
              go({ name: "credits" });
            }}
          >
            Photo credits
          </a>
        </p>
      </footer>
    </div>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" className="logo">
      <circle cx="16" cy="16" r="15" />
      <path d="M7 17c3-5 9-7 14-4l4-3v12l-4-3c-5 3-11 1-14-2z" />
      <circle cx="11.5" cy="15.5" r="1.3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DangerBadge({ level }: { level: DangerLevel }) {
  return <span className={`danger danger--${level}`}>{DANGER[level]}</span>;
}

function SpeciesCard({ sp, logged, go }: { sp: Species; logged: boolean; go: Nav }) {
  return (
    <a
      className={`card ${logged ? "is-logged" : ""}`}
      href={toHash({ name: "species", id: sp.id })}
      onClick={(e) => {
        e.preventDefault();
        go({ name: "species", id: sp.id });
      }}
    >
      <div className="card__media">
        <Photo id={sp.id} alt={sp.commonName} />
        <span className="card__num">{dexNumber(sp.number)}</span>
        {logged && (
          <span className="card__logged" aria-label="Logged">
            <CheckIcon />
          </span>
        )}
      </div>
      <div className="card__body">
        <h3>{sp.commonName}</h3>
        <p className="card__sci">{sp.scientificName}</p>
        <div className="card__foot">
          <span className="card__sign">
            <HandIcon /> {sp.handSign.name}
          </span>
          <DangerBadge level={sp.danger} />
        </div>
      </div>
    </a>
  );
}

function HandIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="hand-icon">
      <path
        d="M5 8V3.5a1 1 0 0 1 2 0V7m0-4.5v-.5a1 1 0 0 1 2 0V7m0-4a1 1 0 0 1 2 0v4.5m0-3a1 1 0 0 1 2 0V10c0 3-2 5-5 5-2 0-3-1-4.5-3L2 9.5a1 1 0 0 1 1.6-1.2L5 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Dex({
  filters,
  setFilters,
  sightings,
  go,
}: {
  filters: DexFilters;
  setFilters: (f: DexFilters) => void;
  sightings: Sightings;
  go: Nav;
}) {
  const list = SPECIES.filter(
    (s) =>
      matchesQuery(s, filters.q) &&
      (filters.area === "all" || s.areas.includes(filters.area)) &&
      (!filters.loggedOnly || sightings.has(s.id)),
  );
  const grouped = FAMILIES.map((f) => ({ ...f, items: list.filter((s) => s.family === f.id) })).filter(
    (g) => g.items.length > 0,
  );
  const filtered = filters.q.trim() !== "" || filters.area !== "all" || filters.loggedOnly;

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Diver's field guide</p>
          <h1>Spot it. Sign it. Log it.</h1>
          <p className="lede">
            {SPECIES.length} animals divers meet on reefs around the world, each with a photo, the regions
            where you'll find it, and the hand signal to show your buddy.
          </p>
          <div className="hero__stats">
            <div>
              <strong>{SPECIES.length}</strong>
              <span>species</span>
            </div>
            <div>
              <strong>{AREAS.length}</strong>
              <span>dive regions</span>
            </div>
            <div>
              <strong>{sightings.count}</strong>
              <span>in your logbook</span>
            </div>
          </div>
        </div>
        <div className="hero__mosaic" aria-hidden="true">
          <Photo id="manta-ray" alt="" eager className="hero__a" />
          <Photo id="green-turtle" alt="" eager className="hero__b" />
          <Photo id="nudibranch" alt="" eager className="hero__c" />
        </div>
      </section>

      <section className="dex" aria-label="Species index">
        <div className="toolbar">
          <label className="search">
            <SearchIcon />
            <span className="visually-hidden">Search species or signs</span>
            <input
              type="search"
              value={filters.q}
              placeholder="Search name, Latin name or sign"
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            />
          </label>
          <label className="select">
            <span className="visually-hidden">Dive region</span>
            <select
              value={filters.area}
              onChange={(e) => setFilters({ ...filters, area: e.target.value as DexFilters["area"] })}
            >
              <option value="all">All regions</option>
              {AREAS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={`toggle ${filters.loggedOnly ? "is-on" : ""}`}
            aria-pressed={filters.loggedOnly}
            onClick={() => setFilters({ ...filters, loggedOnly: !filters.loggedOnly })}
          >
            <CheckIcon /> Logged only
          </button>
        </div>

        {filtered && (
          <p className="result-line">
            {list.length} of {SPECIES.length} species
            <button
              type="button"
              className="link-btn"
              onClick={() => setFilters({ q: "", area: "all", loggedOnly: false })}
            >
              Clear filters
            </button>
          </p>
        )}

        {grouped.map((g) => (
          <div key={g.id} className="group">
            <h2 className="group__title">
              {g.label} <span>{g.items.length}</span>
            </h2>
            <div className="grid">
              {g.items.map((sp) => (
                <SpeciesCard key={sp.id} sp={sp} logged={sightings.has(sp.id)} go={go} />
              ))}
            </div>
          </div>
        ))}

        {list.length === 0 && (
          <div className="empty">
            <p>
              {filters.loggedOnly && sightings.count === 0
                ? "Your logbook is empty. Open a species and tap “Log sighting” after a dive."
                : "No species match those filters."}
            </p>
          </div>
        )}
      </section>
    </>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function AreasView({ go, sightings }: { go: Nav; sightings: Sightings }) {
  return (
    <section className="page">
      <header className="page__head">
        <p className="eyebrow">Browse by region</p>
        <h1>Dive areas</h1>
        <p className="lede">Pick where you're diving to see what you're likely to meet and the signs to know.</p>
      </header>
      <div className="areas">
        {AREAS.map((area) => {
          const list = speciesInArea(area.id);
          const seen = list.filter((s) => sightings.has(s.id)).length;
          return (
            <a
              key={area.id}
              className="area-card"
              href={toHash({ name: "area", id: area.id })}
              onClick={(e) => {
                e.preventDefault();
                go({ name: "area", id: area.id });
              }}
            >
              <Photo id={area.cover} alt="" />
              <div className="area-card__body">
                <p className="area-card__region">{area.region}</p>
                <h2>{area.name}</h2>
                <p className="area-card__blurb">{area.blurb}</p>
                <p className="area-card__count">
                  {list.length} species{seen > 0 && <> · {seen} logged</>}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function BackLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="back" onClick={onClick}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}

function AreaView({ id, sightings, go, back }: { id: DiveAreaId; sightings: Sightings; go: Nav; back: () => void }) {
  const area = getArea(id)!;
  const list = speciesInArea(id);
  const seen = list.filter((s) => sightings.has(s.id)).length;
  const hazards = list.filter((s) => s.danger === "hazard");

  return (
    <section className="page">
      <BackLink label="All areas" onClick={back} />
      <div className="banner">
        <Photo id={area.cover} alt="" eager />
        <div className="banner__body">
          <p className="eyebrow">{area.region}</p>
          <h1>{area.name}</h1>
          <p>{area.blurb}</p>
          <div className="banner__meta">
            <span>{list.length} species</span>
            <span>
              {seen}/{list.length} logged
            </span>
            {hazards.length > 0 && <span>Hazards: {hazards.map((h) => h.commonName).join(", ")}</span>}
          </div>
        </div>
      </div>
      <div className="grid">
        {list.map((sp) => (
          <SpeciesCard key={sp.id} sp={sp} logged={sightings.has(sp.id)} go={go} />
        ))}
      </div>
    </section>
  );
}

function SpeciesView({ id, sightings, go, back }: { id: string; sightings: Sightings; go: Nav; back: () => void }) {
  const sp = getSpecies(id)!;
  const logged = sightings.has(sp.id);
  const prev = SPECIES[(sp.number - 2 + SPECIES.length) % SPECIES.length];
  const next = SPECIES[sp.number % SPECIES.length];
  const sameSign = SPECIES.filter((o) => o.id !== sp.id && o.handSign.name === sp.handSign.name);

  return (
    <section className="page">
      <div className="species-nav">
        <BackLink label="Back" onClick={back} />
        <div className="species-nav__step">
          <a
            href={toHash({ name: "species", id: prev.id })}
            onClick={(e) => {
              e.preventDefault();
              go({ name: "species", id: prev.id });
            }}
            aria-label={`Previous: ${prev.commonName}`}
          >
            ‹ {dexNumber(prev.number)}
          </a>
          <a
            href={toHash({ name: "species", id: next.id })}
            onClick={(e) => {
              e.preventDefault();
              go({ name: "species", id: next.id });
            }}
            aria-label={`Next: ${next.commonName}`}
          >
            {dexNumber(next.number)} ›
          </a>
        </div>
      </div>

      <article className="species">
        <div className="species__col">
          <Photo id={sp.id} alt={`${sp.commonName} underwater`} eager credit className="species__photo" />

          <section className="signblock" aria-labelledby="sign-title">
            <h2 id="sign-title" className="section-title">
              <HandIcon /> Hand signal
            </h2>
            <SignCard sign={sp.handSign} />
            {sameSign.length > 0 && (
              <p className="signblock__same">
                Same signal for{" "}
                {sameSign.map((o, i) => (
                  <span key={o.id}>
                    {i > 0 && ", "}
                    <a
                      href={toHash({ name: "species", id: o.id })}
                      onClick={(e) => {
                        e.preventDefault();
                        go({ name: "species", id: o.id });
                      }}
                    >
                      {o.commonName}
                    </a>
                  </span>
                ))}
                . Point at the animal so your buddy knows which one you mean.
              </p>
            )}
          </section>
        </div>

        <div className="species__col">
          <header className="species__head">
            <p className="species__num">{dexNumber(sp.number)}</p>
            <h1>{sp.commonName}</h1>
            <p className="species__sci">{sp.scientificName}</p>
          </header>

          <dl className="facts">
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
                <DangerBadge level={sp.danger} />
              </dd>
            </div>
          </dl>

          <p className="species__about">{sp.about}</p>
          <div className={`tip tip--${sp.danger}`}>
            <strong>Diver tip</strong>
            <p>{sp.tip}</p>
          </div>

          <div className="species__areas">
            <h2>Where to see it</h2>
            <div className="chips">
              {sp.areas.map((aid) => (
                <a
                  key={aid}
                  className="chip"
                  href={toHash({ name: "area", id: aid })}
                  onClick={(e) => {
                    e.preventDefault();
                    go({ name: "area", id: aid });
                  }}
                >
                  {getArea(aid)!.name}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={`log-btn ${logged ? "is-logged" : ""}`}
            aria-pressed={logged}
            onClick={() => sightings.toggle(sp.id)}
          >
            <CheckIcon /> {logged ? "In your logbook" : "Log sighting"}
          </button>
        </div>
      </article>
    </section>
  );
}

function SignsView({ go }: { go: Nav }) {
  const signs = useMemo(() => {
    const map = new Map<string, { sign: Species["handSign"]; species: Species[] }>();
    for (const sp of SPECIES) {
      const entry = map.get(sp.handSign.name);
      if (entry) entry.species.push(sp);
      else map.set(sp.handSign.name, { sign: sp.handSign, species: [sp] });
    }
    const rank = { universal: 0, common: 1, regional: 2 };
    return [...map.values()].sort((a, b) => rank[a.sign.consensus] - rank[b.sign.consensus]);
  }, []);

  return (
    <section className="page">
      <header className="page__head">
        <p className="eyebrow">Cheat sheet</p>
        <h1>Hand signs</h1>
        <p className="lede">
          Every signal in the guide. Learn the ones marked “Widely used” first. For the rest, agree on them with
          your buddy before the dive.
        </p>
      </header>
      <div className="legend">
        <span>
          <span className="consensus consensus--universal">Widely used</span> understood almost everywhere
        </span>
        <span>
          <span className="consensus consensus--common">Common</span> many dive centres use it
        </span>
        <span>
          <span className="consensus consensus--regional">Varies</span> check locally
        </span>
      </div>
      <div className="signs">
        {signs.map(({ sign, species }) => (
          <div key={sign.name} className="signs__item">
            <SignCard sign={sign} compact />
            <div className="signs__species">
              {species.map((sp) => (
                <a
                  key={sp.id}
                  href={toHash({ name: "species", id: sp.id })}
                  onClick={(e) => {
                    e.preventDefault();
                    go({ name: "species", id: sp.id });
                  }}
                >
                  <Photo id={sp.id} alt="" />
                  <span>{sp.commonName}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function IdentifyView({ go }: { go: Nav }) {
  const [preview, setPreview] = useState<string | null>(null);
  const [area, setArea] = useState<DiveAreaId | "all">("all");
  const [family, setFamily] = useState<SignFamily | "all">("all");
  const [pick, setPick] = useState<Species | null>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const candidates = SPECIES.filter(
    (s) => (area === "all" || s.areas.includes(area)) && (family === "all" || s.family === family),
  );

  return (
    <section className="page">
      <header className="page__head">
        <p className="eyebrow">Match your photo</p>
        <h1>Identify</h1>
        <p className="lede">
          Add a photo from your dive, narrow down by region and animal type, then compare it side by side with
          the guide. Your photo stays on your device. Automatic recognition is not available yet.
        </p>
      </header>

      <div className="identify">
        <div className="compare">
          <label className={`drop ${preview ? "has-image" : ""}`}>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file?.type.startsWith("image/")) setPreview(URL.createObjectURL(file));
              }}
            />
            {preview ? (
              <img src={preview} alt="Your dive photo" />
            ) : (
              <span className="drop__empty">
                <CameraIcon />
                <strong>Add your photo</strong>
                <span>Tap to choose an image</span>
              </span>
            )}
            {preview && <span className="drop__change">Change photo</span>}
          </label>
          <div className={`compare__match ${pick ? "" : "is-empty"}`}>
            {pick ? (
              <>
                <Photo id={pick.id} alt={pick.commonName} />
                <div className="compare__caption">
                  <strong>{pick.commonName}</strong>
                  <a
                    href={toHash({ name: "species", id: pick.id })}
                    onClick={(e) => {
                      e.preventDefault();
                      go({ name: "species", id: pick.id });
                    }}
                  >
                    Open entry ›
                  </a>
                </div>
              </>
            ) : (
              <p className="compare__hint">Choose a candidate below to compare.</p>
            )}
          </div>
        </div>

        <div className="filters">
          <label className="select">
            <span className="visually-hidden">Region</span>
            <select value={area} onChange={(e) => setArea(e.target.value as DiveAreaId | "all")}>
              <option value="all">Any region</option>
              {AREAS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
          <div className="chips" role="group" aria-label="Animal type">
            <button type="button" className={`chip ${family === "all" ? "is-on" : ""}`} onClick={() => setFamily("all")}>
              All
            </button>
            {FAMILIES.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`chip ${family === f.id ? "is-on" : ""}`}
                onClick={() => setFamily(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <p className="result-line">{candidates.length} candidates</p>
        <div className="thumbs">
          {candidates.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`thumb ${pick?.id === s.id ? "is-on" : ""}`}
              onClick={() => setPick(s)}
              aria-pressed={pick?.id === s.id}
            >
              <Photo id={s.id} alt="" />
              <span>{s.commonName}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true">
      <path
        d="M4 8h3l2-3h6l2 3h3v11H4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CreditsView() {
  return (
    <section className="page">
      <header className="page__head">
        <p className="eyebrow">Attribution</p>
        <h1>Photo credits</h1>
        <p className="lede">
          All photographs come from Wikimedia Commons and are used under the licences listed. They have been
          resized for the web.
        </p>
      </header>
      <ul className="credits">
        {SPECIES.map((sp) => {
          const c = PHOTO_CREDITS[sp.id];
          return (
            <li key={sp.id}>
              <Photo id={sp.id} alt="" />
              <div>
                <strong>{sp.commonName}</strong>
                <span>
                  <a href={c.source} target="_blank" rel="noreferrer">
                    {c.author}
                  </a>{" "}
                  · {c.license}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="credits__note">
        Placement diagrams are original. Sign descriptions are based on common recreational diving practice and are
        not an agency standard.
      </p>
    </section>
  );
}