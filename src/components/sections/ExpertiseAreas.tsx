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

        <Stagger className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-10 xl:grid-cols-4 xl:grid-rows-[auto_auto_auto_1fr] xl:gap-x-4 xl:gap-y-0">
          {expertiseAreas.map((area) => (
            <StaggerItem
              key={area.slug}
              as="article"
              className="group stage grid grid-cols-[6.5rem_1fr] rounded-3xl p-3 sm:flex sm:flex-col xl:row-span-4 xl:grid xl:grid-cols-1 xl:grid-rows-subgrid"
            >
              <div className="flex items-center justify-center max-sm:row-span-2 sm:pt-2 sm:pb-1">
                <Image
                  src={ART[area.slug]}
                  alt=""
                  width={480}
                  height={480}
                  sizes="(min-width: 640px) 184px, 104px"
                  className="w-26 transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:scale-[1.05] sm:w-46"
                />
              </div>

              <h3 className="self-end px-3 text-xl leading-[1.15] font-semibold tracking-[-0.024em] text-ink sm:self-auto">
                {area.name}
              </h3>
              <p className="mt-1.5 px-3 pb-3 sm:pb-5 text-sm leading-normal text-ink-400">
                {area.promise}
              </p>

              <ul className="flex flex-col gap-2.5 rounded-2xl bg-white p-4 max-sm:col-span-2 sm:mt-auto xl:mt-0">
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
