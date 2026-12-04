import type { CSSProperties } from "react";

// Files in /public/logos are single-colour (black + transparency) at twice the
// size shown here, so one CSS invert turns the whole strip white in dark mode.
type Logo = { file: string; name: string; w: number; h: number };

export const COMPANY_LOGOS: Logo[] = [
  { file: "thegreymatter", name: "The Grey Matter", w: 301, h: 48 },
  { file: "amazon", name: "Amazon", w: 199, h: 60 },
  { file: "microsoft", name: "Microsoft", w: 225, h: 48 },
  { file: "google", name: "Google", w: 182, h: 60 },
  { file: "ebay", name: "eBay", w: 140, h: 56 },
  { file: "great-hill-partners", name: "Great Hill Partners", w: 237, h: 72 },
  { file: "bairesdev", name: "BairesDev", w: 268, h: 40 },
  { file: "shining-image", name: "Shining Image", w: 201, h: 76 },
  { file: "niryu", name: "NirYu", w: 151, h: 40 },
];

function Track({ logos, hidden }: { logos: Logo[]; hidden?: boolean }) {
  return (
    <ul className="marquee-track" aria-hidden={hidden ? "true" : undefined}>
      {logos.map((logo) => (
        <li
          key={logo.file}
          title={logo.name}
          className="flex h-12 shrink-0 items-center opacity-65 transition-opacity duration-300 hover:opacity-100"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/logos/${logo.file}.webp`}
            alt={hidden ? "" : logo.name}
            width={logo.w / 2}
            height={logo.h / 2}
            decoding="async"
            fetchPriority="low"
            className="block dark:invert"
            style={{ width: logo.w / 2, height: logo.h / 2 }}
          />
        </li>
      ))}
    </ul>
  );
}

/** A row of logos that slides sideways in a loop (CSS only; see globals.css). */
export default function LogoMarquee({
  logos,
  label,
  reverse,
  seconds = 45,
}: {
  logos: Logo[];
  label: string;
  reverse?: boolean;
  seconds?: number;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="marquee"
      data-reverse={reverse ? "" : undefined}
      style={{ "--marquee-d": `${seconds}s` } as CSSProperties}
    >
      <Track logos={logos} />
      <Track logos={logos} hidden />
    </div>
  );
}
