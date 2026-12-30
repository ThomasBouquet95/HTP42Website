import { SectionHeader } from "@/components/ui/SectionHeader";
import { Orb, ORB_COLOURS } from "@/components/ui/Orb";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { expertiseAreas } from "@/content/expertise";
import { copy } from "@/content/copy";

/**
 * Illustrative expertise areas as compact editorial cards. These are examples
 * of where our experts are asked in, not a practice structure.
 *
 * The card is read in one order: which area, then what we are actually asked
 * for. So the service names are set at reading size in ink, the summary above
 * them is smaller and grey because it is context, and the line diagram that
 * used to sit in the corner is gone. It was ornament competing with the one
 * thing on the card worth scanning.
 *
 * Layout note: at four up the cards become a row subgrid, so the title, the
 * summary, the service list and the closing link each share a track across all
 * four. Titles that run to two lines no longer push everything beneath them out
 * of step. Below that breakpoint the cards stay a flex column and the link is
 * pushed to the foot, so the bottoms still line up.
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

        <Stagger className="no-scrollbar mt-14 grid grid-cols-1 gap-4 max-sm:-mx-5 max-sm:flex max-sm:scroll-px-5 max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-3 sm:grid-cols-2 md:mt-16 xl:grid-cols-4 xl:grid-rows-[auto_auto_auto_1fr] xl:gap-y-0">
          {expertiseAreas.map((area, i) => (
              <StaggerItem
                key={area.slug}
                className="max-sm:w-[82%] max-sm:shrink-0 max-sm:snap-start xl:row-span-4 xl:grid xl:grid-rows-subgrid"
              >
                <div
                  className="group relative flex h-full flex-col p-6 md:p-7 card card-lift  xl:row-span-4 xl:grid xl:grid-rows-subgrid"
                >
                  {/* 1. the mark, and the index beside it. One row, so the
                      four cards keep the same number of subgrid tracks they
                      had before the mark existed. */}
                  <div className="flex items-start justify-between gap-4">
                    <Orb
                      {...ORB_COLOURS[i % ORB_COLOURS.length]}
                      delay={i * 1.4}
                      className="w-11 shrink-0 transition-transform duration-700 group-hover:scale-[1.07] md:w-12"
                    />
                    <span className="eyebrow tnum text-ink-200">
                      {area.index}
                    </span>
                  </div>

                  {/* 2. name */}
                  <h3 className="mt-6 text-xl font-semibold leading-[1.15] tracking-[-0.024em] text-ink transition-colors duration-500 group-hover:text-brand md:text-2xl xl:text-xl">
                    {area.name}
                  </h3>

                  {/* 3. summary. Context for the list, so it is set below it
                      in size and weight rather than beside it. */}
                  <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-ink-400">
                    {area.promise}
                  </p>

                  {/* 4. representative service lines. They used to sit above
                      a link into a page of their own; with one page there is
                      nowhere to go, so the list runs to the foot of the card
                      and the subgrid closes on it. */}
                  <ul className="rule mt-6 flex flex-col pt-4">
                    {area.services.map((service) => (
                      <li
                        key={service.slug}
                        className="border-b border-ink/[0.07] py-3 text-base font-medium leading-snug tracking-[-0.006em] text-ink transition-colors duration-500 last:border-0 group-hover:text-brand"
                      >
                        {service.name}
                      </li>
                    ))}
                  </ul>

                </div>
              </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
