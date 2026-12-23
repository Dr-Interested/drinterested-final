"use client"

import Link from "next/link"
import Image from "@/components/site/img"
import { Instagram, Linkedin, ArrowUp } from "lucide-react"
import NewsletterForm from "./newsletter-form"
import DiscordIcon from "@/components/icons/discord-icon"
import { usePathname } from "next/navigation"
import { isPortalPath } from "@/components/analytics-consent"

export default function Footer() {
  // The newsletter widget loads ConvertKit's script, so it isn't shown on portal pages.
  const portal = isPortalPath(usePathname())
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <footer className="bg-[#405862] text-white py-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Column 1: Logo and Description */}
          <div className="md:col-span-3">
            <div className="mb-4 inline-flex rounded-2xl bg-cream px-4 py-3">
              <Image src="/brand/logo-stacked.png" alt="Dr. Interested" width={120} height={98} className="logo-adapt h-auto w-[104px]" />
            </div>
            <p className="text-sm mb-4 text-white/80">
              A youth led global healthcare organization: healthcare career education, access to policy spaces, and
              community spaces for young people everywhere.
            </p>
            <div className="flex space-x-3">
              <Link
                href="https://www.instagram.com/dr.interested/"
                className="text-white hover:text-[#4ecdc4] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/company/dr-interested"
                className="text-white hover:text-[#4ecdc4] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link
                href="https://discord.gg/pzbGRgsGXY"
                className="text-white hover:text-[#4ecdc4] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discord"
              >
                <DiscordIcon className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-base font-semibold mb-3 flex items-center">
              <span className="w-2 h-4 bg-[#4ecdc4] mr-2"></span>
              Quick Links
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <Link href="/" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/our-work" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/publications" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Publications
                </Link>
              </li>
              <li>
                <Link href="/members" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Members
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/impact-report" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  2026 Annual Impact Report
                </Link>
              </li>
              <li>
                <Link href="/our-work/in-the-media" className="text-white/80 hover:text-[#4ecdc4] transition-colors">
                  In the Media
                </Link>
              </li>
              <li>
                <Link
                  href="https://chess.drinterested.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-[#4ecdc4] transition-colors"
                >
                  Simmon Chang Chess Club
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="md:col-span-3">
            <h3 className="text-base font-semibold mb-3 flex items-center">
              <span className="w-2 h-4 bg-[#4ecdc4] mr-2"></span>
              Contact Us
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <div className="text-[#8ee6df] font-medium text-xs">Need our Admin?</div>
                <a
                  href="mailto:admin@drinterested.org"
                  className="text-white/80 hover:text-[#4ecdc4] transition-colors"
                >
                  admin@drinterested.org
                </a>
              </li>
              <li>
                <div className="text-[#8ee6df] font-medium text-xs">Want to sponsor us?</div>
                <a
                  href="mailto:finance@drinterested.org"
                  className="text-white/80 hover:text-[#4ecdc4] transition-colors"
                >
                  finance@drinterested.org
                </a>
              </li>
              <li>
                <div className="text-[#8ee6df] font-medium text-xs">Want to work with us?</div>
                <a
                  href="mailto:outreach@drinterested.org"
                  className="text-white/80 hover:text-[#4ecdc4] transition-colors"
                >
                  outreach@drinterested.org
                </a>
              </li>
              <li>
                <div className="text-[#8ee6df] font-medium text-xs">Everything else:</div>
                <a
                  href="mailto:general@drinterested.org"
                  className="text-white/80 hover:text-[#4ecdc4] transition-colors"
                >
                  general@drinterested.org
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Updated */}
          <div className="md:col-span-4">
            <h3 className="text-base font-semibold mb-3 flex items-center">
              <span className="w-2 h-4 bg-[#4ecdc4] mr-2"></span>
              Stay Updated
            </h3>
            <p className="text-sm mb-3 text-white/80">Subscribe for the latest events and opportunities.</p>

            {/* Use our newsletter component with compact styling for the footer */}
            {portal ? (
              <Link href="/" className="inline-block text-sm underline text-white/80 hover:text-white">
                Subscribe on our homepage
              </Link>
            ) : (
              <div className="bg-[#4f6b75] p-3 rounded">
                <NewsletterForm darkMode={true} showFirstName={false} compact={true} />
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#4f6b75] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-white/70 text-center md:text-left order-2 md:order-1">
            © {new Date().getFullYear()} Dr. Interested. All rights reserved. A Canadian youth led project; our
            nonprofit work runs through Future Interested, a fiscally sponsored 501(c)(3).
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs order-1 md:order-2">
            <Link
              href="/dashboard?login=true"
              className="portal-dashboard-link bg-[#4f6b75] hover:bg-[#4ecdc4] hover:text-[#405862] text-white px-2.5 py-1 rounded transition-all font-medium"
            >
              Portal Dashboard
            </Link>
            <Link href="/terms" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/ai-policy" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              AI Policy
            </Link>
            <Link href="/editorial-standards" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Editorial Standards
            </Link>
            <Link href="/image-licensing" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Image Licensing
            </Link>
            <Link href="/safeguarding-policy" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Safeguarding Policy
            </Link>
            <Link href="/sponsorships#legal-status" className="text-white/70 hover:text-[#4ecdc4] transition-colors">
              Legal Status
            </Link>
            <button
              onClick={scrollToTop}
              className="text-white hover:text-[#4ecdc4] transition-colors bg-[#4f6b75] p-1.5 rounded-full"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
