import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4, Poppins } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Two faces, and the wordmark.
 *
 * Inter leads, carried across every size by its optical size axis, which is
 * the whole of what a separate "display" cut would give us.
 *
 * Source Serif 4 stays for one job: the italic accent inside a headline. That
 * pairing, a neutral grotesque with a serif italic for the editorial note, is
 * the one the reference sites use, and it is why the accent is a change of
 * voice rather than a change of colour.
 */
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-source-serif",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  /* The optical size axis is what "Inter Display" is: at headline sizes the
     browser picks a cut with tighter spacing and smaller apertures, and at
     reading sizes it picks the open one. One file, both jobs, and nothing
     extra to download. */
  axes: ["opsz"],
});

/** The brand wordmark face, used only in the logo lockups. */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} · ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "life sciences consulting",
    "clinical data management",
    "pharma data strategy",
    "AI in life sciences",
    "OpenStudyBuilder",
    "CDISC",
    "EU AI Act",
    "clinical metadata management",
    "digital transformation pharma",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${sourceSerif.variable} ${inter.variable} ${poppins.variable}`}
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          // Organisation schema — helps the firm surface correctly in search.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.name,
              alternateName: site.shortName,
              url: site.url,
              email: site.contact.email,
              description: site.description,
              areaServed: "Global",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Basel",
                addressCountry: "CH",
              },
              sameAs: [site.contact.linkedin],
              knowsAbout: [
                "Clinical Data Management",
                "CDISC Standards",
                "OpenStudyBuilder",
                "EU AI Act compliance",
                "Life sciences data strategy",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
