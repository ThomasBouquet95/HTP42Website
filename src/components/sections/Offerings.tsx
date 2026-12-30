"use client";

import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Mark } from "@/components/ui/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { useTabs } from "@/components/motion/useTabs";
import { offerings } from "@/content/offerings";
import { copy } from "@/content/copy";

/** One rendered scene per offering, in public/art. */
const SCENES: Record<string, string> = {
  "expert-deployment": "/art/deploy.webp",
  "consulting-projects": "/art/project.webp",
};

/**
 * The two ways clients work with HTP42, drawn as what they are: one firm, and
 * a line out to two bubbles. Expert Deployment is one of ours standing inside
 * the client's team; Consulting Projects is a whole team of ours round a
 * finished piece of work.
 *
 * Both names, promises and scenes are always on screen. Choosing a bubble
 * lights the line to it and shows its detail underneath. Both details share
 * one grid cell from lg up, so switching never changes the page height.
 */
export function Offerings() {
  const { active, tab, panel } = useTabs(offerings.length);

  return (
    <section id="offerings" className="section">
      <div className="shell">
        <SectionHeader
          index="01"
          eyebrow={copy.home.offerings.eyebrow}
          title={copy.home.offerings.title}
          lead={copy.home.offerings.lead}
        />

        <Reveal className="mt-8 md:mt-14">
          <div className="stage rounded-3xl px-3 pt-8 pb-3 sm:px-6 sm:pb-6 md:pt-14">
            <div
              role="tablist"
              aria-label={copy.home.offerings.eyebrow}
              className="relative grid grid-cols-2 [--bubble:clamp(7.25rem,21vw,16rem)]"
            >
              {/* The line. Bubble centres sit at a quarter and three quarters
                  of the width, the firm at the half. */}
              <div
                className="pointer-events-none absolute inset-x-1/4 top-[calc(var(--bubble)/2)] h-0.5 -translate-y-1/2 bg-brand/20"
                aria-hidden="true"
              >
                <span
                  className={`absolute top-0 h-full w-1/2 bg-azure transition-[left] duration-700 [transition-timing-function:var(--ease-out-expo)] ${
                    active === 0 ? "left-0" : "left-1/2"
                  }`}
                />
                <span
                  key={active}
                  className={`line-pulse absolute top-1/2 size-2.5 rounded-full bg-azure ${
                    active === 0 ? "[--to:0%]" : "[--to:100%]"
                  }`}
                />
                <span className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_6px_20px_-6px_rgba(20,80,200,0.45)] md:size-16">
                  <Mark className="h-auto w-5 text-brand md:w-9" />
                </span>
              </div>

              {offerings.map((offering, i) => {
                const on = active === i;
                return (
                  <button
                    key={offering.slug}
                    {...tab(i)}
                    className="group flex cursor-pointer flex-col items-center rounded-2xl px-1 text-center"
                  >
                    <span
                      className={`relative grid size-[var(--bubble)] place-items-center rounded-full bg-white transition-shadow duration-500 ${
                        on
                          ? "shadow-[0_0_0_3px_var(--color-azure),0_24px_48px_-20px_rgba(20,80,200,0.5)]"
                          : "shadow-[0_0_0_1px_rgba(20,80,200,0.14),0_16px_36px_-22px_rgba(20,80,200,0.4)] group-hover:shadow-[0_0_0_2px_rgba(30,145,249,0.55),0_20px_40px_-20px_rgba(20,80,200,0.45)]"
                      }`}
                    >
                      <Image
                        src={SCENES[offering.slug]}
                        alt=""
                        width={1200}
                        height={1200}
                        quality={92}
                        sizes="(min-width: 1220px) 360px, 34vw"
                        className="w-[96%] -translate-y-[5%] transition-transform duration-700 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]"
                      />
                    </span>
                    <span
                      className={`relative -mt-5 rounded-full px-3.5 py-2 text-xs leading-none font-semibold tracking-[-0.016em] whitespace-nowrap transition-colors duration-500 sm:px-6 sm:py-3 sm:text-lg md:-mt-6 ${
                        on
                          ? "bg-brand text-white"
                          : "bg-white text-ink shadow-[0_0_0_1px_rgba(20,80,200,0.16)] group-hover:text-brand"
                      }`}
                    >
                      {offering.name}
                    </span>
                    <span
                      className={`mt-4 max-w-[18ch] text-xs leading-snug font-medium tracking-[-0.01em] transition-colors duration-500 sm:max-w-none sm:text-base ${
                        on ? "text-brand" : "text-ink-400"
                      }`}
                    >
                      {offering.promise}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid md:mt-12">
              {offerings.map((offering, i) => (
                <div
                  key={offering.slug}
                  {...panel(i)}
                  className={`grid grid-rows-[auto_1fr] gap-6 rounded-2xl bg-white p-4 transition-opacity duration-500 [grid-area:1/1] sm:p-8 max-sm:gap-4 max-sm:px-5 max-sm:pt-5 max-sm:pb-3 ${
                    active === i
                      ? "opacity-100"
                      : "invisible opacity-0 max-lg:hidden"
                  }`}
                >
                  <h3 className="sr-only">{offering.name}</h3>
                  <p className="max-w-[92ch] text-base leading-relaxed tracking-[-0.01em] text-ink">
                    {offering.body}
                  </p>

                  <dl className="grid sm:gap-3 lg:grid-cols-3 lg:gap-4">
                    {offering.points.map((point) => (
                      <div
                        key={point.label}
                        className={`sm:rounded-2xl sm:p-6 ${
                          /* The one point about companies other than HTP42 is
                             the one drawn in navy. */
                          point.partners
                            ? "mt-1 rounded-2xl bg-ink-900 p-5"
                            : "border-t border-line py-4 sm:border-0 sm:bg-paper-2"
                        }`}
                      >
                        <dt
                          className={`text-base leading-snug font-semibold tracking-[-0.014em] text-balance ${
                            point.partners ? "text-white" : "text-ink"
                          }`}
                        >
                          {point.label}
                        </dt>
                        <dd
                          className={`mt-2.5 text-sm leading-relaxed ${
                            point.partners ? "text-white/75" : "text-ink-400"
                          }`}
                        >
                          {point.detail}
                          {point.partners && (
                            <span className="mt-3 flex flex-wrap items-center gap-2">
                              <span className="font-medium text-azure">
                                {copy.home.offerings.partnersLabel}
                              </span>
                              {point.partners.map((partner) => (
                                <span
                                  key={partner}
                                  className="rounded-full bg-white/12 px-2.5 py-1 leading-none font-medium text-white"
                                >
                                  {partner}
                                </span>
                              ))}
                            </span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
