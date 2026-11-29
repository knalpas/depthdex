import { useState } from "react";
import { PHOTO_CREDITS } from "../data/photos";
import { photoUrl } from "../data/species";

export function Photo({
  id,
  alt,
  className = "",
  eager = false,
  credit = false,
}: {
  id: string;
  alt: string;
  className?: string;
  eager?: boolean;
  credit?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const info = PHOTO_CREDITS[id];
  return (
    <figure className={`photo ${loaded ? "is-loaded" : ""} ${className}`}>
      <img
        src={photoUrl(id)}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        ref={(img) => {
          if (img?.complete) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
      />
      {credit && info && (
        <figcaption>
          Photo: <a href={info.source} target="_blank" rel="noreferrer">{info.author}</a> · {info.license}
        </figcaption>
      )}
    </figure>
  );
}
