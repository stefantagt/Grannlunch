import { season } from "../season";
import { HouseIcon, LunchIcon, NeighborsIcon, WalkIcon } from "./Icons";

const photo = (file: string) => `${import.meta.env.BASE_URL}bjorkhaga/web/${file}`;

const heroPhotos = {
  original: photo("IMG_1778.jpg"),
  lightSnow: photo("hero-winter-light.jpg"),
  heavySnow: photo("hero-winter-heavy.jpg"),
};

if (season.winterBackground && typeof document !== "undefined") {
  for (const src of [heroPhotos.heavySnow, heroPhotos.lightSnow]) {
    if (document.head.querySelector(`link[data-hero-preload="${src}"]`)) continue;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = src;
    link.setAttribute("fetchpriority", src === heroPhotos.heavySnow ? "high" : "low");
    link.dataset.heroPreload = src;
    document.head.appendChild(link);
  }
}

const symbols = [
  { label: "Hemmakontor", Icon: HouseIcon },
  { label: "Promenad", Icon: WalkIcon },
  { label: "Socialt", Icon: NeighborsIcon },
  { label: "Lunch", Icon: LunchIcon },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        {season.winterBackground ? (
          <div className="hero-slides">
            <img
              className="hero-photo hero-photo-original"
              src={heroPhotos.original}
              alt=""
              fetchPriority="low"
            />
            <img
              className="hero-photo hero-photo-light"
              src={heroPhotos.lightSnow}
              alt=""
              decoding="async"
              fetchPriority="low"
            />
            <img
              className="hero-photo hero-photo-heavy"
              src={heroPhotos.heavySnow}
              alt=""
              decoding="async"
              fetchPriority="high"
            />
          </div>
        ) : (
          <img className="hero-photo" src={heroPhotos.original} alt="" fetchPriority="high" />
        )}
        <div className="hero-shade" />
      </div>
      <div className="story">
        <ul className="symbols">
          {symbols.map(({ label, Icon }) => (
            <li key={label}>
              <span className="symbol-icon">
                <Icon />
              </span>
              {label}
            </li>
          ))}
        </ul>
        <h1 id="hero-title">
          Lunch med grannarna.{" "}
          <span className="hero-accent">En promenad bort.</span>
        </h1>
        <p className="lede">
          Jobbar du hemma ibland? Det gör säkert flera av dina grannar i
          Björkhaga också. Häng med ut från hemmakontoret på en gemensam
          promenad och lunch.
        </p>
        <div className="actions">
          <a className="button" href="#nasta">
            Se nästa lunch
          </a>
          <a className="button button-secondary" href="#hur">
            Hur funkar det?
          </a>
        </div>
      </div>
    </section>
  );
}
