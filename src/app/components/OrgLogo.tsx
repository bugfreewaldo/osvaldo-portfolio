import { Building2, GraduationCap } from "lucide-react";

/**
 * Small square tile with an organisation's emblem, for the About page cards.
 * Files in /public/logos/marks are single-colour (black + transparency), so a
 * CSS invert turns them white in dark mode. Without a logo it shows an icon.
 * The image is decorative: the organisation's name is always in the card text.
 */
export default function OrgLogo({ logo, kind }: { logo?: string; kind: "company" | "school" }) {
  const Fallback = kind === "school" ? GraduationCap : Building2;
  return (
    <span
      aria-hidden="true"
      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
    >
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/logos/marks/${logo}.webp`}
          alt=""
          loading="lazy"
          decoding="async"
          className="max-h-8 max-w-8 object-contain dark:invert"
        />
      ) : (
        <Fallback className="h-5 w-5 text-zinc-500 dark:text-zinc-400" strokeWidth={1.75} />
      )}
    </span>
  );
}
