"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

export type LightboxItem = {
  src: string;
  alt: string;
  title?: string;
  details?: string[];
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

type LightboxProps = {
  item: LightboxItem | null;
  onClose: () => void;
};

/** Full-screen image preview with focus trap, Escape and scroll lock. */
export function Lightbox({ item, onClose }: LightboxProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;

    const trigger = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/90 p-4 sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={item.title ? `${item.title} certificate` : "Certificate preview"}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-5xl flex-col"
      >
        <div className="flex items-start justify-between gap-4 pb-3 text-white">
          <div className="min-w-0">
            {item.title && (
              <h2 className="truncate font-display text-lg tracking-tight">
                {item.title}
              </h2>
            )}
            {item.details && item.details.length > 0 && (
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-white/60">
                {item.details.join(" · ")}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-[72vh] w-full">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="90vw"
            className="object-contain"
          />
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
