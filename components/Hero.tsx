"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { consultantConfig } from "@/config/consultant";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-[#E5DFD3] bg-[#FAF8F4]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial copy column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#706A62]">
              <span className="h-px w-8 bg-[#9E7B42]" aria-hidden="true" />
              <span>
                {consultantConfig.organization} Advisory &bull;{" "}
                {consultantConfig.name}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-serif text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.015em] text-[#1B1A18] sm:text-5xl lg:text-[3.35rem]"
            >
              Your Property Journey Starts With the Right Guidance.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#4E4A44] sm:text-lg">
              Connect with Lavanya at NexHouz for personalized assistance with
              your property requirements. Share your preferences and let us help
              you explore suitable opportunities.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <a
                href="#enquiry"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#1E354D] px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#16283B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40 sm:text-base"
              >
                <span>Submit an Enquiry</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <WhatsAppButton
                label="Connect on WhatsApp"
                variant="outline"
                size="lg"
              />
            </div>

            <div className="border-t border-[#E5DFD3] pt-5">
              <ul
                aria-label="Property enquiry categories"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.12em] text-[#706A62]"
              >
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9E7B42]" aria-hidden="true" />
                  Residential Plots
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9E7B42]" aria-hidden="true" />
                  Apartments &amp; Villas
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#9E7B42]" aria-hidden="true" />
                  Commercial Enquiries
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Architectural photograph column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#DFD7C8] bg-[#EFE9DD] sm:aspect-[16/11] lg:aspect-[5/4]">
                <Image
                  src={siteConfig.heroImage.src}
                  alt={siteConfig.heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#706A62]">
                <span>
                  Tailored property consultation &bull; {consultantConfig.name},{" "}
                  {consultantConfig.organization}
                </span>
                <span className="tracking-wide text-[#9E7B42]">
                  lavanya.nexhouz.com
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
