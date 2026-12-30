import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { PartnerPortrait } from "@/components/ui/PartnerPortrait";
import { ThreeSides } from "@/components/sections/ThreeSides";
import { EXPERT_COUNT, leadership } from "@/content/network";
import { networkEffect } from "@/content/audiences";
import { copy } from "@/content/copy";

/**
 * The network, in one section. Previously this was split across a "why HTP42"
 * block and a separate network teaser, which read as two takes on the same
 * subject with the case studies in between. Merged, it runs in the order a
 * reader needs: who the partners are, then why the three sided model produces
 * access a client could not source alone.
 */
export function TheNetwork() {
  return (
    <section id="network" className="section">
      <div className="shell">
        <SectionHeader
          index="03"
          eyebrow={copy.home.network.eyebrow}
          title={copy.home.network.title}
          lead={copy.home.network.lead}
        />

        {/* The partners */}
        <div className="mt-10 md:mt-14">
          <h3 className="sr-only">{copy.home.network.partnersHeading}</h3>
          <Stagger className="grid grid-cols-1 gap-x-8 gap-y-8 max-sm:gap-y-0 sm:grid-cols-2 lg:grid-cols-5 lg:grid-rows-[auto_auto_auto_auto] lg:gap-x-6 lg:gap-y-0 xl:gap-x-8">
            {leadership.map((person) => (
              <StaggerItem
                key={person.name}
                as="article"
                className="group grid content-start max-sm:grid-cols-[5.5rem_1fr] max-sm:items-start max-sm:gap-x-5 max-sm:border-t max-sm:border-ink/10 max-sm:py-5 max-sm:first:border-t-0 max-sm:first:pt-0 lg:row-span-4 lg:grid-rows-subgrid"
              >
                <div className="max-sm:row-span-3">
                  <PartnerPortrait
                    name={person.name}
                    photo={person.photo}
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 44vw, 5.5rem"
                  />
                </div>
                <h4 className="mt-5 text-lg font-semibold tracking-[-0.024em] text-ink transition-colors duration-500 group-hover:text-brand max-sm:mt-0">
                  {person.name}
                </h4>
                <p className="mt-1 text-xs font-medium tracking-[-0.006em] text-brand">
                  {person.role}
                </p>
                <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-ink-400 ">
                  {person.note}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Why the model works, from three sides */}
        <div className="mt-20 md:mt-28">
          <Reveal className="grid items-center gap-x-12 gap-y-3 lg:grid-cols-12">
            <h3 className="text-2xl font-semibold tracking-[-0.026em] text-ink md:text-3xl lg:col-span-5">
              {copy.home.network.threeSidesHeading}
            </h3>
            <p className="text-base leading-normal text-ink-400 lg:col-span-7">
              {copy.home.network.threeSidesLead}
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-8 md:mt-10">
            <ThreeSides />
          </Reveal>
        </div>

        {/* What the three sides add up to */}
        <Reveal className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[60ch] text-xl leading-snug font-medium tracking-[-0.022em] text-ink">
            {networkEffect}
          </p>
          <p className="shrink-0 text-xl leading-snug font-medium tracking-[-0.022em] text-brand">
            {EXPERT_COUNT}+ experts
          </p>
        </Reveal>
      </div>
    </section>
  );
}
