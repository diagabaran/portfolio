import type { ReactNode } from "react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { hasText } from "@/lib/utils";

type SocialLink = {
  label: string;
  href: string;
  icon: ReactNode;
  external: boolean;
};

export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [];
  const iconProps = { className: "size-4", "aria-hidden": true } as const;

  if (hasText(profile.github)) {
    links.push({
      label: "GitHub",
      href: profile.github,
      icon: <FaGithub {...iconProps} />,
      external: true,
    });
  }
  if (hasText(profile.linkedin)) {
    links.push({
      label: "LinkedIn",
      href: profile.linkedin,
      icon: <FaLinkedinIn {...iconProps} />,
      external: true,
    });
  }
  if (hasText(profile.facebook)) {
    links.push({
      label: "Facebook",
      href: profile.facebook,
      icon: <FaFacebookF {...iconProps} />,
      external: true,
    });
  }
  if (hasText(profile.email)) {
    links.push({
      label: "Email",
      href: `mailto:${profile.email}`,
      icon: <Mail {...iconProps} />,
      external: false,
    });
  }
  if (hasText(profile.phone)) {
    links.push({
      label: "Call",
      href: hasText(profile.phoneHref)
        ? profile.phoneHref
        : `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
      icon: <Phone {...iconProps} />,
      external: false,
    });
  }
  return links;
}

type SocialLinksProps = {
  className?: string;
  /** Icon-only buttons (true) or icon + label (false). */
  compact?: boolean;
};

export function SocialLinks({ className, compact = true }: SocialLinksProps) {
  const links = getSocialLinks();
  if (!links.length) return null;

  return (
    <ul className={className}>
      {links.map(({ label, href, icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
            aria-label={compact ? label : undefined}
            title={compact ? label : undefined}
            className={
              compact
                ? "grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink"
                : "inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            }
          >
            {icon}
            {!compact && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
