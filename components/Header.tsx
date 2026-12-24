"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { consultantConfig } from "@/config/consultant";
import { siteConfig } from "@/config/site";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD3] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: NexHouz brand mark + consultant identity */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <a
            href="#top"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40 rounded-sm"
            aria-label={`${siteConfig.name} — ${consultantConfig.name} home`}
          >
            <BrandLogo size="header" priority />
          </a>

          <span
            className="h-6 w-px shrink-0 bg-[#DFD7C8]"
            aria-hidden="true"
          />

          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm sm:text-[15px] font-semibold tracking-tight text-[#1B1A18]">
              {consultantConfig.name}
            </p>
            <p className="hidden sm:block truncate text-[11px] font-medium uppercase tracking-[0.14em] text-[#706A62]">
              {consultantConfig.title}
            </p>
          </div>
        </div>

        {/* Center: Desktop anchor navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4E4A44] transition-colors hover:text-[#1B1A18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40 rounded-sm px-1 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#1E354D] px-4 py-2 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#16283B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
          >
            Contact Us
          </a>
          <WhatsAppButton
            label="WhatsApp"
            variant="outline"
            size="sm"
          />
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          <WhatsAppButton
            label="Connect on WhatsApp"
            variant="outline"
            size="sm"
            iconOnly
            className="min-h-[44px] min-w-[44px] px-0"
          />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#DFD7C8] bg-[#FAF8F4] text-[#1B1A18] transition-colors hover:bg-[#F3EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#E5DFD3] bg-white md:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 space-y-3">
              <div className="border-b border-[#EFE9DD] pb-3">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#706A62]">
                  {consultantConfig.organization} Advisory • {consultantConfig.name}
                </p>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {siteConfig.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-sm px-2 text-base font-medium text-[#1B1A18] transition-colors hover:bg-[#FAF8F4]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="grid grid-cols-1 gap-2.5 pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#1E354D] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#16283B]"
                >
                  Contact Us
                </a>
                <WhatsAppButton
                  label="Connect on WhatsApp"
                  variant="solid"
                  size="md"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
