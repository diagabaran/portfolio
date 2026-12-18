"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Award, Maximize2 } from "lucide-react";
import { certificates, type Certificate } from "@/data/portfolio";
import { hasText } from "@/lib/utils";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Lightbox, type LightboxItem } from "@/components/lightbox";

function CertificateCard({
  certificate,
  onOpen,
}: {
  certificate: Certificate;
  onOpen: (certificate: Certificate) => void;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  const canEnlarge = hasText(certificate.image) && !imageFailed;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_16px_40px_-24px_rgb(var(--accent)/0.45)]">
      {canEnlarge ? (
        <button
          type="button"
          onClick={() => onOpen(certificate)}
          aria-label={`Enlarge certificate: ${certificate.title}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-line"
        >
          <Image
            src={certificate.image!}
            alt={`Certificate: ${certificate.title}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            onError={() => setImageFailed(true)}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-accent/0 transition-colors duration-300 group-hover:bg-accent/10"
          />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm">
            <Maximize2 className="size-3" aria-hidden="true" />
            Enlarge
          </span>
        </button>
      ) : (
        <div
          className="dot-grid flex aspect-[4/3] items-center justify-center border-b border-line bg-bg"
          aria-hidden="true"
        >
          <Award className="size-10 text-muted/40" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {hasText(certificate.type) && (
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            {certificate.type}
          </p>
        )}
        <h3 className="mt-2 text-balance font-display text-lg leading-snug tracking-tight">
          {certificate.title}
        </h3>
        {hasText(certificate.issuer) && (
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {certificate.issuer}
          </p>
        )}

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4 font-mono text-[10px] uppercase tracking-wider text-muted">
          {[certificate.date, certificate.hours, certificate.mode]
            .filter(hasText)
            .map((value) => (
              <li
                key={value}
                className="rounded-full border border-line px-2 py-1"
              >
                {value}
              </li>
            ))}
        </ul>

        {hasText(certificate.code) && (
          <p className="mt-3 border-t border-line pt-3 font-mono text-[10px] text-muted">
            Credential code{" "}
            <span className="ml-1 text-ink">{certificate.code}</span>
          </p>
        )}
      </div>
    </article>
  );
}

export function Certificates({ index }: { index: string }) {
  const [selected, setSelected] = useState<LightboxItem | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const handleOpen = (certificate: Certificate) => {
    setSelected({
      src: certificate.image!,
      alt: `Certificate: ${certificate.title}`,
      title: certificate.title,
      details: [
        certificate.issuer,
        certificate.date,
        certificate.hours,
        certificate.mode,
        certificate.code ? `Code ${certificate.code}` : "",
      ].filter(hasText),
    });
  };

  return (
    <>
      <Section
        id="certificates"
        index={index}
        kicker="Training"
        title="Certificates"
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, i) => (
            <Reveal key={`${certificate.title}-${i}`} delay={(i % 3) * 0.05} className="h-full">
              <CertificateCard certificate={certificate} onOpen={handleOpen} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Lightbox item={selected} onClose={close} />
    </>
  );
}
