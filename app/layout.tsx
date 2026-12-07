import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* ── Type system: three roles ──────────────────────────────────
   display → editorial high-contrast serif, headlines only
   sans    → UI + body, tightened tracking
   mono    → labels, stats, percentages, technical data
────────────────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kumbham Ajay | Software Engineer – Frontend & Node.js",
    template: "%s | Kumbham Ajay",
  },
  description:
    "Software Engineer specialising in React.js, Next.js, and TypeScript — building scalable, accessible, and high-performance web applications, with backend work in Node.js and PostgreSQL.",
  keywords: [
    "Frontend Developer", "React", "Next.js", "TypeScript",
    "GraphQL", "Node.js", "PostgreSQL", "Tailwind CSS", "Web Development", "Kumbham Ajay",
  ],
  authors: [{ name: "Kumbham Ajay" }],
  creator: "Kumbham Ajay",
  publisher: "Kumbham Ajay",
  formatDetection: { email: true, address: false, telephone: false },
  metadataBase: new URL("https://kumbhamajay.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kumbhamajay.dev",
    title: "Kumbham Ajay | Software Engineer – Frontend & Node.js",
    description:
      "Building scalable, high-performance web applications with React.js, Next.js, and TypeScript.",
    siteName: "Kumbham Ajay",
    images: [{
      url: "/images/og-image.jpg",
      width: 1200, height: 630,
      alt: "Kumbham Ajay — Software Engineer, Frontend & Node.js",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumbham Ajay | Software Engineer – Frontend & Node.js",
    description:
      "Building scalable, high-performance web applications with React.js, Next.js, and TypeScript.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true, follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)",  color: "#0D0C0A" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${instrument.variable} ${mono.variable} antialiased`}
    >
      <head>
        {/* Reveals start at opacity:0 and are un-hidden by JS. Without JS
            that would leave the page blank, so force them visible. Raw CSS
            via dangerouslySetInnerHTML — React would escape the child
            combinator to &gt;, which is not decoded inside <style>. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal-mask > *{opacity:1!important;transform:none!important}</style>",
          }}
        />
      </head>
      <body className="bg-paper dark:bg-ink-950 text-ink-900 dark:text-ink-50 min-h-screen flex flex-col selection:bg-accent/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-ink-950 focus:text-paper focus:text-sm"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
