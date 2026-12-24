"use client";

import { motion } from "framer-motion";
import { Building2, ClipboardCheck, Compass, type LucideIcon } from "lucide-react";

interface BenefitItem {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
}

const benefitItems: readonly BenefitItem[] = [
  {
    number: "01",
    title: "Personalized Assistance",
    description:
      "One-on-one attention centered on your residential or commercial requirements, timeline, and decision criteria.",
    Icon: Compass,
  },
  {
    number: "02",
    title: "Property Consultation",
    description:
      "Focused discussions around property type, preferred locations, and budget considerations to help clarify options.",
    Icon: Building2,
  },
  {
    number: "03",
    title: "Dedicated Enquiry Support",
    description:
      "Organized, responsive follow-up from your initial requirement submission through every step of your enquiry.",
    Icon: ClipboardCheck,
  },
];

export function Benefits() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
      {benefitItems.map(({ number, title, description, Icon }, index) => (
        <motion.article
          key={title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
          className="group flex flex-col justify-between rounded-sm border border-[#E5DFD3] bg-[#FAF8F4] p-6 sm:p-8 transition-colors duration-200 hover:border-[#C8BCAA]"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DFD7C8] bg-white text-[#1E354D] transition-colors group-hover:border-[#9E7B42]/50">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold tracking-wider text-[#9E7B42]">
                {number}
              </span>
            </div>

            <h3 className="mt-6 font-serif text-2xl font-semibold text-[#1B1A18]">
              {title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#4E4A44] sm:text-[15px]">
              {description}
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
