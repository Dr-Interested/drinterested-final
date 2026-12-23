"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "@/components/site/img"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Instagram, Linkedin } from "lucide-react"
import DiscordIcon from "@/components/icons/discord-icon"
import { LanguagePicker, useSiteLang } from "@/components/site/language-picker"
import { ThemeToggle } from "@/components/site/theme-toggle"

type Route = { href: string; label: string; children?: { href: string; label: string }[] }

const routes: Route[] = [
  { href: "/", label: "Home" },
  {
    href: "/our-work",
    label: "Our Work",
    children: [
      { href: "/our-work", label: "Our Programs" },
      { href: "/impact-report", label: "2026 Impact Report" },
      { href: "/our-work/in-the-media", label: "In the Media" },
    ],
  },
  { href: "/events", label: "Events" },
  { href: "/publications", label: "Publications" },
  { href: "/members", label: "Members" },
  { href: "/sponsorships", label: "Sponsorships" },
  {
    href: "/contact",
    label: "Contact",
    children: [
      { href: "/contact", label: "Contact Us" },
      { href: "/contact#media-inquiries", label: "Media Inquiries" },
      { href: "/contact#profiles-hub", label: "Profiles Hub" },
    ],
  },
]

// Hand-written French navigation; Google Translate gets these wrong ("Home" becomes "Maison").
const FR: Record<string, string> = {
  Home: "Accueil",
  "Our Work": "Notre travail",
  "Our Programs": "Nos programmes",
  "2026 Impact Report": "Rapport d'impact 2026",
  "In the Media": "Dans les médias",
  Events: "Événements",
  Publications: "Publications",
  Members: "Équipe",
  Sponsorships: "Commandites",
  Contact: "Contact",
  "Contact Us": "Nous joindre",
  "Media Inquiries": "Demandes des médias",
  "Profiles Hub": "Nos profils",
  "Join Us": "Nous rejoindre",
  "Interested?": "Intéressé?",
}

export default function Navbar() {
  const lang = useSiteLang()
  // In French, our labels replace Google's and are marked so Google leaves them alone.
  const t = (label: string) =>
    lang === "fr" && FR[label] ? (
      <span translate="no" className="notranslate">
        {FR[label]}
      </span>
    ) : (
      label
    )
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sheetRef.current && !sheetRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isActive = (href: string) => {
    if (href === "/") return pathname === href
    return pathname === href || pathname?.startsWith(`${href}/`)
  }

  return (
    <header
      className={cn(
        // Fixed vertical padding and a fixed-width (always-present, just transparent when idle)
        // border at all times — only background/shadow/border-color toggle on scroll, so the
        // header's box height never changes and never shifts page content below it (avoids CLS).
        "fixed top-0 lg:sticky z-50 w-full py-2 border-b backdrop-blur-md supports-[backdrop-filter]:bg-background/60 transition-colors duration-300",
        scrolled ? "bg-white/95 shadow-md border-border" : "bg-transparent border-transparent",
      )}
    >
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0" ref={sheetRef}>
              <SheetTitle className="sr-only">Main navigation</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="p-4 border-b flex items-center">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Image src="/brand/icon.png" alt="" width={36} height={36} priority className="logo-adapt" />
                    <span className="font-display font-semibold text-lg text-ink">
                      Dr. <span className="text-teal-deep">Interested</span>
                    </span>
                  </Link>
                </div>
                <nav className="flex flex-col gap-1 p-4 flex-1 overflow-y-auto">
                  {routes.map((route) => (
                    <Link
                      key={route.href}
                      href={route.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center px-3 py-3 text-sm font-medium transition-colors hover:text-[#405862] rounded-md",
                        isActive(route.href)
                          ? "text-[#405862] font-bold bg-[#f5f1eb]"
                          : "text-muted-foreground hover:bg-[#f5f1eb]/50",
                      )}
                    >
                      {isActive(route.href) && <div className="w-1 h-4 bg-[#4ecdc4] mr-2 rounded-full"></div>}
                      {t(route.label)}
                    </Link>
                  )).flatMap((link, i) => {
                    const children = routes[i].children?.slice(1) ?? []
                    return [
                      link,
                      ...children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setIsOpen(false)}
                          className="ml-6 px-3 py-2 text-sm text-muted-foreground hover:text-[#405862] hover:bg-[#f5f1eb]/50 rounded-md"
                        >
                          {t(c.label)}
                        </Link>
                      )),
                    ]
                  })}
                </nav>
                <div className="p-4 border-t mt-auto flex flex-col gap-2">
                  <Link
                    href="/members/join"
                    className="flex w-full justify-center border border-[#405862] text-[#405862] hover:bg-[#405862]/10 px-4 py-3 rounded-md text-sm font-medium transition-all"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("Join Us")}
                  </Link>
                  <Link
                    href="https://forms.gle/UMyitptfyXvdSCtz7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full justify-center bg-[#405862] text-white hover:bg-[#334852] px-4 py-3 rounded-md text-sm font-medium transition-all hover:shadow-md"
                    onClick={() => setIsOpen(false)}
                  >
                    {t("Interested?")}
                  </Link>
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <Link
                      href="https://discord.gg/pzbGRgsGXY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#405862] hover:text-teal-deep transition-colors"
                      aria-label="Discord"
                      onClick={() => setIsOpen(false)}
                    >
                      <DiscordIcon className="h-5 w-5" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/dr.interested/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#405862] hover:text-teal-deep transition-colors"
                      aria-label="Instagram"
                      onClick={() => setIsOpen(false)}
                    >
                      <Instagram className="h-5 w-5" />
                    </Link>
                    <Link
                      href="https://www.linkedin.com/company/dr-interested"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#405862] hover:text-teal-deep transition-colors"
                      aria-label="LinkedIn"
                      onClick={() => setIsOpen(false)}
                    >
                      <Linkedin className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-8 h-8 md:w-9 md:h-9 transition-transform duration-300 group-hover:-rotate-6">
              <Image src="/brand/icon.png" alt="" fill sizes="36px" priority className="logo-adapt" />
            </div>
            <div className="whitespace-nowrap font-display font-semibold text-base md:text-lg text-ink">
              <span translate="no" className="notranslate">
                Dr. <span className="text-teal-deep">Interested</span>
              </span>
              <span className="sr-only"> home</span>
            </div>
          </Link>
        </div>
        <nav className="hidden lg:flex items-center gap-0.5 lg:ml-3 xl:gap-2">
          {routes.map((route) => (
            <div key={route.href} className="relative group">
              <Link
                href={route.href}
                className={cn(
                  "whitespace-nowrap text-sm font-medium transition-colors hover:text-[#405862] relative py-1 px-2 rounded-md",
                  isActive(route.href) ? "text-[#405862] font-bold" : "text-muted-foreground hover:bg-[#f5f1eb]/50",
                )}
              >
                {t(route.label)}
                {isActive(route.href) && (
                  <span className="absolute -bottom-[5px] left-0 w-full h-0.5 bg-[#4ecdc4] rounded-full"></span>
                )}
              </Link>
              {route.children && (
                // Opens on hover and on keyboard focus (focus-within), no JavaScript needed.
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-2 z-50">
                  <div className="min-w-[190px] rounded-lg border bg-white shadow-lg py-1">
                    {route.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block whitespace-nowrap px-4 py-2 text-sm text-[#405862]/90 hover:bg-[#f5f1eb] hover:text-[#405862]"
                      >
                        {t(c.label)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 xl:gap-3">
          <div className="flex items-center">
            <LanguagePicker />
            <ThemeToggle />
          </div>
          <Link
            href="/members/join"
            className="hidden lg:inline-flex whitespace-nowrap border border-[#405862] text-[#405862] hover:bg-[#405862]/10 px-3 py-1.5 rounded-md text-sm font-medium transition-all hover:shadow-md hover:scale-105 duration-300"
          >
            {t("Join Us")}
          </Link>
          <Link
            href="https://discord.gg/pzbGRgsGXY"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex whitespace-nowrap bg-[#405862] text-white hover:bg-[#334852] px-3 py-1.5 rounded-md text-sm font-medium transition-all hover:shadow-md hover:scale-105 duration-300"
          >
            {t("Interested?")}
          </Link>
          <div className="flex items-center gap-2 lg:hidden xl:flex">
            <Link
              href="https://discord.gg/pzbGRgsGXY"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#405862] hover:text-teal-deep transition-colors hover:scale-110 duration-200"
              aria-label="Discord"
            >
              <DiscordIcon className="h-5 w-5" />
            </Link>
            <Link
              href="https://www.instagram.com/dr.interested/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#405862] hover:text-teal-deep transition-colors hover:scale-110 duration-200"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            <Link
              href="https://www.linkedin.com/company/dr-interested"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#405862] hover:text-teal-deep transition-colors hover:scale-110 duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
