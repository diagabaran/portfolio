import { ArrowUpRight, MapPin } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import { hasText } from "@/lib/utils";
import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { ContactForm } from "@/components/contact-form";

export function Contact({ index }: { index: string }) {
  const hasForm = Boolean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

  return (
    <Section id="contact" index={index} kicker="Contact" title="Get in touch">
      <div
        className={
          hasForm
            ? "grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16"
            : "grid max-w-2xl gap-12"
        }
      >
        <div>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted">
            Have a question, an opportunity, or just want to say hi? My inbox is
            open.
          </p>

          {hasText(profile.email) && (
            <a
              href={`mailto:${profile.email}`}
              className="link-underline mt-8 inline-flex max-w-full items-center gap-2 font-display text-xl tracking-tight sm:text-2xl"
            >
              <span className="break-all">{profile.email}</span>
              <ArrowUpRight
                className="size-5 shrink-0 text-accent"
                aria-hidden="true"
              />
            </a>
          )}

          <SocialLinks
            compact={false}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3"
          />

          {hasText(profile.location) && (
            <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              {profile.location}
            </p>
          )}

          {hasText(contact.mapEmbedUrl) && (
            <div className="mt-6 max-w-md overflow-hidden rounded-xl border border-line">
              <iframe
                src={contact.mapEmbedUrl}
                title={`Map of ${profile.location || "my area"}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full grayscale transition-[filter] duration-500 hover:grayscale-0"
              />
            </div>
          )}
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
