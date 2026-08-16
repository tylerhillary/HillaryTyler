import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Background } from "@/components/layout/Background";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CommandPaletteProvider } from "@/components/providers/CommandPaletteProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { site } from "@/lib/content";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap"
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tylerhillary.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: `%s — ${site.name}`
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Hillary Tyler",
    "software engineer",
    "full stack developer",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Flutter",
    "portfolio"
  ],
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    siteName: `${site.name} — Portfolio`,
    images: [{ url: "/images/profile.jpg", width: 900, height: 1100, alt: site.name }]
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/profile.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07070a" },
    { media: "(prefers-color-scheme: light)", color: "#fafafc" }
  ],
  width: "device-width",
  initialScale: 1
};

/**
 * Applied before first paint so the stored theme never flashes. Kept inline and
 * dependency-free on purpose — it must run synchronously in <head>.
 */
const themeScript = `(function(){try{var key='portfolio-theme';var stored=localStorage.getItem(key);var prefersLight=window.matchMedia('(prefers-color-scheme: light)').matches;var theme=stored||(prefersLight?'light':'dark');if(theme==='light'){document.documentElement.classList.add('light');}document.documentElement.style.colorScheme=theme;}catch(e){}})();`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  description: site.description,
  url: siteUrl,
  sameAs: site.socials.filter((social) => social.href.startsWith("http")).map((social) => social.href),
  knowsAbout: [
    "Software Architecture",
    "Full Stack Development",
    "TypeScript",
    "React",
    "Next.js",
    "Python",
    "Flutter"
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Topfaith University, Mkpatak"
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body
        className={`${sans.variable} ${display.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <CommandPaletteProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-5 focus:py-2.5 focus:text-sm focus:text-bg"
            >
              Skip to content
            </a>

            <Background />
            <ScrollProgress />
            <CustomCursor />
            <Navbar />

            <div id="main">{children}</div>

            <Footer />
          </CommandPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
