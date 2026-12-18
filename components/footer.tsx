import { Phone } from "lucide-react";
import { FaFacebookF } from "react-icons/fa6";
import { profile } from "@/data/portfolio";
import { hasText, initials } from "@/lib/utils";
import { BackToTop } from "@/components/back-to-top";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center border border-accent bg-accent font-mono text-[11px] text-on-accent">
            {initials(profile.name) || "•"}
          </span>
          <div>
            <p className="text-sm">
              {profile.name.trim() || "Portfolio"}
              <span className="text-accent">.</span>
            </p>
            <p className="font-mono text-[11px] text-muted">
              © {year} · Built with Next.js
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {hasText(profile.phone) && (
            <a
              href={profile.phoneHref}
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <Phone className="size-4 text-accent" aria-hidden="true" />
              {profile.phone}
            </a>
          )}
          {hasText(profile.facebook) && (
            <a
              href={profile.facebook}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Facebook (opens in a new tab)"
              className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
            >
              <FaFacebookF className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <BackToTop />
      </div>
    </footer>
  );
}
