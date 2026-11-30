"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, FileDown } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { saveLangPref } from "./LanguageBanner";
import { href as localHref, localeFromPath, stripLocale, toLocalePath } from "@/lib/i18n";

const NAV = [
  { href: "/", en: "Home", es: "Inicio" },
  { href: "/projects", en: "Projects", es: "Proyectos" },
  { href: "/blog", en: "Blog", es: "Blog" },
  { href: "/about", en: "About", es: "Sobre mí" },
  { href: "/uses", en: "Uses", es: "Herramientas" },
  { href: "/testimonials", en: "Testimonials", es: "Testimonios" },
  { href: "/contact", en: "Contact", es: "Contacto" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);
  // Position of the highlight behind the active nav link. It is one element
  // that slides between links with a CSS transition (no animation library).
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  // Tells the inline script in layout.tsx that hydration happened, so scroll
  // reveals keep their hidden-until-seen state.
  useEffect(() => {
    (window as unknown as { __hydrated?: boolean }).__hydrated = true;
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    const frame = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [pathname]);

  const locale = localeFromPath(pathname);
  const es = locale === "es";
  const navLinks = NAV.map((l) => ({ href: localHref(l.href, locale), base: l.href, label: es ? l.es : l.en }));
  const otherLocale = es ? "en" : "es";
  const switchHref = toLocalePath(pathname, otherLocale);
  const basePath = stripLocale(pathname);
  const cvHref = es ? "/Osvaldo_Restrepo_Resume_ES.pdf" : "/Osvaldo_Restrepo_Resume.pdf";

  const isActive = (base: string) => {
    if (base === "/") return basePath === "/";
    return basePath.startsWith(base);
  };

  const seg = (on: boolean) =>
    `rounded-md px-2.5 py-1.5 transition-colors ${on ? "bg-background text-foreground shadow-sm" : "text-muted"}`;

  const langSwitch = (
    <Link
      href={switchHref}
      onClick={() => saveLangPref(otherLocale)}
      hrefLang={otherLocale}
      className="inline-flex items-center rounded-lg bg-surface-2 p-[3px] text-xs font-medium"
    >
      <span className={seg(!es)}>EN</span>
      <span className={seg(es)}>ES</span>
      <span className="sr-only">{es ? ", view this page in English" : ", ver esta página en español"}</span>
    </Link>
  );

  return (
    <header className="print:hidden sticky top-0 z-50 border-b border-line bg-background/85 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo: terminal mark + wordmark */}
        <Link href={localHref("/", locale)} aria-label={es ? "waldo, inicio" : "waldo, home"} className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid place-items-center w-7 h-7 rounded-md bg-accent text-accent-fg font-mono text-xs font-semibold"
          >
            &gt;_
          </span>
          <span className="font-mono font-semibold text-[17px] tracking-tight text-foreground">
            waldo<span className="caret text-zinc-400 dark:text-zinc-500">_</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div ref={navRef} className="relative isolate hidden md:flex items-center">
          <span
            aria-hidden="true"
            className="absolute top-1/2 -z-10 h-9 -translate-y-1/2 rounded-lg bg-surface-2 transition-[left,width,opacity] duration-300 ease-out"
            style={pill ? { left: pill.left, width: pill.width, opacity: 1 } : { opacity: 0 }}
          />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.base) ? "page" : undefined}
              className={`px-2.5 lg:px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActive(link.base) ? `text-foreground ${pill ? "" : "bg-surface-2"}` : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href={localHref("/contact", locale)}
            className="hidden xl:inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-200 bg-green-50 text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400 text-xs font-medium transition-colors hover:bg-green-100 dark:hover:bg-green-500/15"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-600 dark:bg-green-400"></span>
            </span>
            {es ? "Disponible" : "Available"}
          </Link>
          {langSwitch}
          <ThemeToggle />
          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3.5 text-sm font-medium rounded-lg border border-line text-foreground hover:bg-surface-2 transition-colors"
          >
            <FileDown className="w-[15px] h-[15px]" />
            <span className="lg:hidden">CV</span>
            <span className="hidden lg:inline">{es ? "Descargar CV" : "Download CV"}</span>
          </a>
        </div>

        {/* Mobile actions */}
        <div className="md:hidden flex items-center gap-2">
          {langSwitch}
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid place-items-center w-11 h-11 rounded-lg text-muted hover:bg-surface-2 transition-colors"
            aria-label={mobileMenuOpen ? (es ? "Cerrar menú" : "Close menu") : es ? "Abrir menú" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu: height animates through grid rows; inert while closed */}
      <div
        id="mobile-menu"
        inert={!mobileMenuOpen}
        className={`md:hidden grid bg-background transition-[grid-template-rows,opacity] duration-300 ease-out ${
          mobileMenuOpen ? "grid-rows-[1fr] opacity-100 border-t border-line" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive(link.base) ? "page" : undefined}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.base) ? "bg-surface-2 text-foreground" : "text-muted hover:bg-surface-2"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={cvHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 mt-4 px-4 py-3 rounded-lg text-base font-medium bg-accent text-accent-fg"
            >
              <FileDown className="w-5 h-5" />
              {es ? "Descargar CV" : "Download CV"}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
