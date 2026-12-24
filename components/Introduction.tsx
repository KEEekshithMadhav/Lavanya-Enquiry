import { Benefits } from "@/components/Benefits";

export function Introduction() {
  return (
    <section
      id="assistance"
      aria-labelledby="assistance-heading"
      className="border-b border-[#E5DFD3] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#706A62]">
            <span className="h-px w-8 bg-[#9E7B42]" aria-hidden="true" />
            <span>Advisory Overview</span>
          </div>

          <h2
            id="assistance-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#1B1A18] sm:text-4xl"
          >
            Personalized Property Assistance
          </h2>

          <p className="text-base leading-relaxed text-[#4E4A44] sm:text-lg">
            Finding the right property begins with understanding your
            requirements. Get in touch with Lavanya to discuss your preferences,
            location, budget and property goals.
          </p>
        </div>

        <Benefits />
      </div>
    </section>
  );
}
