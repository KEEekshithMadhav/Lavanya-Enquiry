import {
  FileCheck2,
  ListChecks,
  MessageSquareText,
  UserRoundCheck,
} from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { consultantConfig } from "@/config/consultant";

const pillars = [
  {
    title: "Personalized Attention",
    description:
      "Every enquiry is addressed around your stated priorities rather than a one-size-fits-all checklist.",
    Icon: UserRoundCheck,
  },
  {
    title: "Requirement-Based Assistance",
    description:
      "Guidance shaped by your preferred property type, target locality, and budget parameters.",
    Icon: ListChecks,
  },
  {
    title: "Professional Communication",
    description:
      "Clear, transparent, and respectful correspondence at a pace comfortable for your planning.",
    Icon: MessageSquareText,
  },
  {
    title: "Convenient Enquiry Process",
    description:
      "Share your requirements quickly through a structured form or start a direct WhatsApp conversation.",
    Icon: FileCheck2,
  },
] as const;

export function ContactSection() {
  return (
    <section
      id="guidance"
      aria-labelledby="guidance-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Why Choose NexHouz */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#706A62]">
            <span className="h-px w-8 bg-[#9E7B42]" aria-hidden="true" />
            <span>Why Choose NexHouz</span>
          </div>

          <h2
            id="guidance-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#1B1A18] sm:text-4xl"
          >
            Your Requirements. Our Guidance.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-sm border border-[#E5DFD3] bg-[#FAF8F4] p-6 transition-colors duration-200 hover:border-[#C8BCAA]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFD7C8] bg-white text-[#1E354D]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-[#1B1A18]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4E4A44]">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Direct Consultation & Configurable Contact Desk */}
        <div
          id="contact"
          className="mt-14 scroll-mt-24 rounded-sm border border-[#DFD7C8] bg-[#FAF8F4] p-6 sm:mt-16 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7B42]">
                Direct Advisory Desk
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1B1A18] sm:text-3xl">
                Connect with {consultantConfig.name} at{" "}
                {consultantConfig.organization}
              </h3>
              <p className="text-sm leading-relaxed text-[#4E4A44] sm:text-base">
                Whether you are beginning your property search or comparing
                options for buying or investment, share your enquiry above or
                initiate a direct conversation via WhatsApp.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <a
                  href="#enquiry"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#1E354D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#16283B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40"
                >
                  Submit an Enquiry
                </a>
                <WhatsAppButton
                  label="Connect on WhatsApp"
                  variant="solid"
                  size="md"
                />
              </div>
            </div>

            <div className="rounded-sm border border-[#E5DFD3] bg-white p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9DD] pb-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#706A62]">
                  Consultant Contact Details
                </h4>
                {(!consultantConfig.contact.hasConfiguredPhone ||
                  !consultantConfig.contact.hasConfiguredEmail) && (
                  <span className="rounded-sm bg-[#F3EFE6] px-2 py-0.5 text-[11px] font-medium text-[#706A62]">
                    Configurable Details
                  </span>
                )}
              </div>

              <dl className="mt-4 divide-y divide-[#EFE9DD] text-sm">
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-[#706A62]">Consultant</dt>
                  <dd className="font-medium text-[#1B1A18]">
                    {consultantConfig.name} &bull; {consultantConfig.title}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-[#706A62]">Phone</dt>
                  <dd className="font-medium text-[#1B1A18]">
                    {consultantConfig.contact.phoneDisplay}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-[#706A62]">Email</dt>
                  <dd className="font-medium text-[#1B1A18]">
                    {consultantConfig.contact.emailDisplay}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-[#706A62]">Office / Desk</dt>
                  <dd className="font-medium text-[#1B1A18]">
                    {consultantConfig.contact.locationDisplay}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="text-[#706A62]">Consultation</dt>
                  <dd className="font-medium text-[#1B1A18]">
                    {consultantConfig.contact.availabilityDisplay}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
