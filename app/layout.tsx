import AccessibilityWidget from "@/components/AccessibilityWidget";
import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Script from "next/script"
import { Toaster } from "@/components/ui/toaster"
import { generateOrganizationSchema, generateWebsiteSchema } from "@/lib/seo-utils"
import { ALL_TIME } from "@/lib/impact-stats"
import SeoSchema from "@/components/seo-schema"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Suspense } from "react"
import AnalyticsConsent from "@/components/analytics-consent"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
// Poppins is the heading face of the impact report and our Instagram graphics.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
})

const SITE_TITLE = "Dr. Interested | Youth Led Global Healthcare Organization"
const SITE_DESCRIPTION = `Youth led global healthcare organization. ${ALL_TIME.youthImpacted} youth impacted in ${ALL_TIME.countries} countries through accessible healthcare career education, policy access, and community spaces.`
const BANNER_ALT = "Dr. Interested: a youth led global healthcare organization"

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Dr. Interested",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Dr. Interested",
    "dr interested",
    "doctor interested",
    "Adil Mukhi",
    "Future Interested",
    "youth healthcare organization",
    "youth led organization",
    "healthcare careers",
    "career education for youth",
    "youth in policy",
    "youth voice in policy",
    "safe online community for youth",
    "healthcare careers",
    "medical careers",
    "law careers for youth",
    "finance careers for youth",
    "high school students",
    "volunteer hours",
    "youth mentorship",
    "research proposal competition",
    "MedExplore",
    "Explore 3 case competition",
    "youth podcast",
    "youth blog",
    "UN ECOSOC civil society",
    "impact report 2026",
    "Mississauga",
    "Canada",
  ],
  authors: [{ name: "Dr. Interested Team" }],
  creator: "Dr. Interested",
  publisher: "Dr. Interested",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.drinterested.org",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Dr. Interested",
    images: [
      {
        url: "/og-2026.jpg",
        width: 1200,
        height: 630,
        alt: BANNER_ALT,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: {
      url: "/og-2026.jpg",
      alt: BANNER_ALT,
      type: "image/jpeg",
    },
    creator: "@DrInterested",
  },
  // NOTE: no `alternates` here on purpose. `alternates.canonical` set on the root layout
  // cascades to every page that doesn't override it, which would point the whole site's
  // canonical at the homepage. Each page declares its own canonical instead; the homepage's
  // lives in app/page.tsx. RSS discovery is handled by the <link rel="alternate"> in <head>.
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "icon", type: "image/png", sizes: "16x16", url: "/favicon-16x16.png" },
    { rel: "icon", type: "image/png", sizes: "32x32", url: "/favicon-32x32.png" },
    { rel: "apple-touch-icon", sizes: "180x180", url: "/apple-touch-icon.png" },
    { rel: "manifest", url: "/site.webmanifest" },
  ],
  metadataBase: new URL("https://www.drinterested.org"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: "#405862",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var root = document.documentElement;
                var theme = localStorage.getItem('theme');
                var useDark = theme === 'dark';
                root.classList.remove('dark', 'light');
                root.classList.add(useDark ? 'dark' : 'light');
                root.style.colorScheme = useDark ? 'dark' : 'light';
              } catch (e) {}
            })();
          `}
        </Script>
        {/* Google Analytics and the Meta Pixel are loaded by <AnalyticsConsent /> only after a
            visitor allows them, and never on portal pages. ConvertKit's script is loaded by the
            newsletter form itself, only where one is shown. */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Dr. Interested RSS Feed"
          href="https://www.drinterested.org/rss.xml"
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${inter.className}`} suppressHydrationWarning>
        {/* enableSystem={false}: the site is light-by-default and only goes dark via the
            AccessibilityWidget toggle. Letting next-themes also react to the OS
            prefers-color-scheme made its resolved theme disagree with the inline
            #theme-init script for OS-dark visitors, producing a hydration mismatch. */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <AccessibilityWidget />
          <SeoSchema id="organization-schema" schema={generateOrganizationSchema()} />
          <SeoSchema id="website-schema" schema={generateWebsiteSchema()} />
          <Suspense fallback={null}>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <div className="h-16 lg:hidden" aria-hidden="true" />
              <main className="flex-1">{children}</main>
              <Footer />
              <Toaster />
            </div>
          </Suspense>
          <Analytics />
          <SpeedInsights />
          <AnalyticsConsent />
        </ThemeProvider>
      </body>
    </html>
  )
}
