import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { profile, site } from "@/data/portfolio";
import { hasText } from "@/lib/utils";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { Footer } from "@/components/footer";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const pageTitle = hasText(profile.name)
  ? hasText(profile.title)
    ? `${profile.name} — ${profile.title}`
    : profile.name
  : "Portfolio";

const description =
  [profile.tagline, profile.bio[0]].find(hasText) ??
  "A personal portfolio website.";

export const metadata: Metadata = {
  ...(hasText(site.url) ? { metadataBase: new URL(site.url) } : {}),
  title: {
    default: pageTitle,
    template: `%s · ${hasText(profile.name) ? profile.name : "Portfolio"}`,
  },
  description,
  ...(hasText(profile.name) ? { authors: [{ name: profile.name }] } : {}),
  creator: hasText(profile.name) ? profile.name : undefined,
  openGraph: {
    type: "website",
    title: pageTitle,
    description,
    siteName: hasText(profile.name) ? profile.name : "Portfolio",
    ...(hasText(site.url) ? { url: site.url } : {}),
    ...(hasText(site.ogImage) ? { images: [{ url: site.ogImage }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description,
    ...(hasText(site.ogImage) ? { images: [site.ogImage] } : {}),
  },
  robots: { index: true, follow: true },
};

/** Runs before paint to avoid a theme flash. Dark is the default look. */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var dark = stored ? stored === "dark" : true;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          {/* Keep animated content readable when JavaScript is off. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[80] rounded-md bg-ink px-4 py-3 text-sm text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
