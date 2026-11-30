import Link from "next/link";
import { Github, Linkedin } from "lucide-react";

interface AuthorCardProps {
  locale?: "en" | "es";
}

export default function AuthorCard({ locale = "en" }: AuthorCardProps) {
  const isEs = locale === "es";
  return (
    <div className="mt-12 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-soft flex items-center justify-center text-accent-fg text-2xl font-bold flex-shrink-0">
          OR
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-zinc-900 dark:text-white">
            Osvaldo Restrepo
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            {isEs
              ? "CTO e ingeniero de IA. Construyo sistemas de IA en producción que resuelven problemas reales."
              : "CTO & AI Engineer. Building production AI systems that solve real problems."}
          </p>
          <div className="flex items-center gap-3 mt-3">
            <a
              href="https://github.com/bugfreewaldo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/osvaldorestrepo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <Link
              href={isEs ? "/es/contact" : "/contact"}
              className="text-sm text-accent dark:text-accent-soft hover:underline ml-auto"
            >
              {isEs ? "Escríbeme" : "Get in touch"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
