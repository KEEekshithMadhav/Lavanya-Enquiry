"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { consultantConfig } from "@/config/consultant";
import { siteConfig } from "@/config/site";

type LegalDocumentType = "privacy" | "terms" | null;

export function Footer() {
  const [activeDocument, setActiveDocument] = useState<LegalDocumentType>(null);

  useEffect(() => {
    if (!activeDocument) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDocument(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeDocument]);

  return (
    <footer className="mt-auto border-t border-[#E5DFD3] bg-[#F3EFE6] text-[#1B1A18]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="space-y-4 md:col-span-5">
            <BrandLogo size="footer" />
            <div className="space-y-1.5 text-sm text-[#4E4A44]">
              <p className="font-semibold text-[#1B1A18]">
                {consultantConfig.name} &mdash; {consultantConfig.title}
              </p>
              <p>
                {consultantConfig.organization} Property Advisory &bull;{" "}
                <span className="text-[#706A62]">lavanya.nexhouz.com</span>
              </p>
            </div>
          </div>

          {/* Configurable Contact Information */}
          <div className="space-y-3 text-sm md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#706A62]">
              Contact Information
            </h3>
            <ul className="space-y-2 text-[#4E4A44]">
              <li>Phone: {consultantConfig.contact.phoneDisplay}</li>
              <li>Email: {consultantConfig.contact.emailDisplay}</li>
              <li>Desk: {consultantConfig.contact.locationDisplay}</li>
            </ul>
            <div className="pt-1">
              <WhatsAppButton
                label="Connect on WhatsApp"
                variant="link"
                size="sm"
              />
            </div>
          </div>

          {/* Navigation & Legal */}
          <div className="space-y-3 text-sm md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#706A62]">
              Information
            </h3>
            <ul className="space-y-2">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[#4E4A44] transition-colors hover:text-[#1B1A18]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDocument("privacy")}
                  className="text-left text-[#4E4A44] underline-offset-4 transition-colors hover:text-[#1B1A18] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDocument("terms")}
                  className="text-left text-[#4E4A44] underline-offset-4 transition-colors hover:text-[#1B1A18] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#DFD7C8] pt-6 text-xs text-[#706A62] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.name}. All rights
            reserved.
          </p>
          <p>
            Property Enquiry Portal &bull; Consultant: {consultantConfig.name}
          </p>
        </div>
      </div>

      {/* Accessible Privacy Policy / Terms & Conditions Modal */}
      {activeDocument && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setActiveDocument(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1A18]/45 p-4 backdrop-blur-[2px]"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#DFD7C8] bg-white p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#EFE9DD] pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7B42]">
                  {siteConfig.name} &bull; {consultantConfig.name}
                </p>
                <h2
                  id="legal-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-[#1B1A18]"
                >
                  {activeDocument === "privacy"
                    ? "Privacy Policy"
                    : "Terms and Conditions"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveDocument(null)}
                aria-label="Close legal information dialog"
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[#E5DFD3] text-[#4E4A44] transition-colors hover:bg-[#FAF8F4] hover:text-[#1B1A18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {activeDocument === "privacy" ? (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4E4A44]">
                <p>
                  This property enquiry portal for {consultantConfig.name} at{" "}
                  {siteConfig.name} collects your name, mobile number, optional
                  email address, and property preferences solely to understand
                  your enquiry and coordinate relevant consultation.
                </p>
                <p>
                  Information shared through this website is used strictly for
                  property consultation follow-up and is not sold or distributed
                  for unrelated third-party marketing.
                </p>
                <p>
                  Submitted enquiry details are recorded securely for property
                  consultation coordination by {consultantConfig.name} at{" "}
                  {siteConfig.name}. You may request an update or removal of
                  your enquiry details at any time during follow-up.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4E4A44]">
                <p>
                  This website serves as an enquiry and communication portal for
                  property consultation with {consultantConfig.name} at{" "}
                  {siteConfig.name} ({siteConfig.domain}).
                </p>
                <p>
                  Submitting an enquiry indicates interest in receiving
                  information or consultation regarding property requirements and
                  does not constitute an offer, reservation, pricing commitment,
                  or contractual agreement.
                </p>
                <p>
                  Property suitability, documentation, and availability are
                  discussed separately during personalized consultation once
                  requirements are reviewed.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-[#EFE9DD] pt-4">
              <button
                type="button"
                onClick={() => setActiveDocument(null)}
                className="inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#1E354D] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#16283B]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
