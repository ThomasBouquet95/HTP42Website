import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { expertiseAreas } from "@/content/expertise";
import { copy } from "@/content/copy";

/** Rendered objects, one per area, in public/art. Lit and coloured as a set. */
const ART: Record<string, string> = {
  "data-and-ai": "/art/data.webp",
  "clinical-data-and-standards": "/art/clinical.webp",
  "technology-strategy": "/art/arch.webp",
  "digital-transformation": "/art/change.webp",
};

/**
 * Illustrative expertise areas: examples of where our experts are asked in,
 * not a practice structure. The object says which area before the title is
 * read; the services are the part worth scanning, so they are set in ink.
 *
 * At four up the cards are a row subgrid, so titles, summaries and lists each
 * start on one line across the set.
 */
export function ExpertiseAreas() {
  return (
    <section id="expertise" className="section">
      <div className="shell">
        <SectionHeader
          index="02"
          eyebrow={copy.home.expertise.eyebrow}
          title={copy.home.expertise.title}
          lead={copy.home.expertise.lead}
        />

        <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 xl:grid-cols-4 xl:grid-rows-[auto_auto_auto_1fr] xl:gap-x-4 xl:gap-y-0">
          {expertiseAreas.map((area) => (
            <StaggerItem
              key={area.slug}
              as="article"
              className="group stage grid grid-cols-[6.5rem_1fr] rounded-3xl p-3 sm:p-4 sm:flex sm:flex-col xl:row-span-4 xl:grid xl:grid-cols-1 xl:grid-rows-subgrid"
            >
              <div className="flex items-center justify-center max-sm:row-span-2 sm:pt-7 sm:pb-7">
                <Image
                  src={ART[area.slug]}
                  alt=""
                  width={1200}
                  height={1200}
                  quality={92}
                  sizes="(min-width: 640px) 240px, 140px"
                  className="w-22 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:scale-[1.05] sm:w-38"
                />
              </div>

              <h3 className="self-end px-3 text-xl leading-[1.15] font-semibold tracking-[-0.024em] text-ink sm:self-auto">
                {area.name}
              </h3>
              <p className="mt-2 px-3 pb-3 text-sm leading-relaxed sm:mt-3 sm:pb-7 text-ink-400">
                {area.promise}
              </p>

              <ul className="flex flex-col gap-3.5 rounded-2xl bg-white p-5 max-sm:col-span-2 sm:mt-auto xl:mt-0">
                {area.services.map((service) => (
                  <li
                    key={service.slug}
                    className="flex gap-2.5 text-sm leading-snug font-medium tracking-[-0.008em] text-ink"
                  >
                    <span
                      className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-azure"
                      aria-hidden="true"
                    />
                    {service.name}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
