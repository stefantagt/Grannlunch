import { useEffect, useState, type CSSProperties } from "react";
import { formatLunchWeekday } from "../format";
import { season } from "../season";

function BannerText({ lunchDate }: { lunchDate?: string | null }) {
  const when = lunchDate ? formatLunchWeekday(lunchDate) : null;

  return (
    <>
      <span aria-hidden="true">❄️ </span>
      Nästa Grannlunch
      {when ? ` – ${when}!` : null}
    </>
  );
}

export function Header({ lunchDate }: { lunchDate?: string | null }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const header = document.querySelector(".header");
      const headerHeight = header?.getBoundingClientRect().height ?? 72;
      const limit = hero ? Math.max(24, hero.offsetHeight - headerHeight) : 24;
      setSolid(window.scrollY > limit);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className={solid ? "header header--solid" : "header"}>
      <div className="wrap header-inner">
        <a className="wordmark" href="#top">
          <span className="wordmark-name">
            Grannlunch
            {season.santaHat ? <SantaHat /> : null}
          </span>
          <span className="wordmark-place">Björkhaga</span>
        </a>
        <a className="header-news" href="#nasta">
          <span className="header-news-full">
            <BannerText lunchDate={lunchDate} />
          </span>
          <span className="header-news-short">
            <BannerText lunchDate={lunchDate} />
          </span>
        </a>
        <nav className="nav" aria-label="Sidans avsnitt">
          <a href="#nasta">Nästa lunch</a>
          <a href="#hur">Hur funkar det?</a>
        </nav>
      </div>
    </header>
  );
}

function SantaHat() {
  return (
    <svg
      className="santa-hat"
      style={{ "--santa-down": `${season.santaHatDown}px` } as CSSProperties}
      viewBox="0 0 70 60"
      aria-hidden="true"
    >
      <path fill="#c62828" d="M14 50C22 34 28 18 33 12c7 8 17 22 25 38H14z" />
      <circle cx="31" cy="13" r="7.2" fill="#fffdf8" />
      <rect x="8" y="46" width="54" height="11" rx="5.5" fill="#fffdf8" />
    </svg>
  );
}
