"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import { getVisibleSections } from "@/lib/sections";
import { cn, initials } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

type NavItem = { id: string; label: string };

export function Navbar() {
  const items = useMemo<NavItem[]>(
    () => [{ id: "home", label: "Home" }, ...getVisibleSections()],
    [],
  );
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const intersecting = useRef(new Set<string>());

  // Highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    const ids = items.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.current.add(entry.target.id);
          else intersecting.current.delete(entry.target.id);
        }
        const first = ids.find((id) => intersecting.current.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // Near the bottom of the page the last section may be too short
    // to reach the middle band, so pin it explicitly.
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        setActive(ids[ids.length - 1] ?? "home");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const displayName = profile.name.trim() || "Portfolio";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${displayName} — back to top`}
        >
          <span className="grid size-8 shrink-0 place-items-center border border-accent bg-accent font-mono text-[11px] tracking-wide text-on-accent transition-colors group-hover:bg-accent/90">
            {initials(profile.name) || "•"}
          </span>
          <span className="hidden truncate font-display text-sm font-medium tracking-tight sm:inline">
            {displayName}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-accent text-on-accent"
                        : "text-muted hover:bg-accent/5 hover:text-ink",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1 rounded-full bg-current transition-opacity",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-ink lg:hidden"
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="animate-fade-up border-t border-line bg-bg lg:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-content px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {items.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b border-line py-3 text-base transition-colors last:border-0",
                      active === item.id
                        ? "text-accent"
                        : "text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                    <span className="font-mono text-[11px] text-muted">
                      {String(index).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
