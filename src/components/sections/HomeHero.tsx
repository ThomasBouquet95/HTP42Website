"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ClientStrip } from "@/components/ui/ClientStrip";
import { HeroLoop } from "@/components/ui/HeroLoop";
import { LogoField } from "@/components/ui/LogoField";
import { usePointerField } from "@/components/motion/usePointerField";
import { RevealLines } from "@/components/motion/Reveal";
import { Accent } from "@/components/ui/Accent";
import { copy } from "@/content/copy";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";

const EASE = [0.16, 1, 0.3, 1] as const;


export function HomeHero() {
  const reduced = useReducedMotionSafe();
  const { scrollY } = useScroll();

  // Clicks only. The hero used to carry a light that followed the cursor and
  // a constellation that leaned towards it; both are gone, so nothing here
  // moves because the mouse moved. A click still puts someone on the field,
  // because that is movement a visitor asked for.
  const { ref: sectionRef, taps } = usePointerField<HTMLElement>(
    !reduced,
    false,
  );

  // A slow lift on the graphic only — the type stays put so it never blurs.
  const fieldY = useTransform(scrollY, [0, 700], [0, -70]);
  const fieldOpacity = useTransform(scrollY, [0, 520], [1, 0.25]);

  return (
    <section
      ref={sectionRef}
      className="grain relative flex min-h-[clamp(36rem,94svh,56rem)] flex-col justify-end overflow-hidden bg-ink pt-18 pb-0 max-lg:min-h-0 sm:pt-28 md:pt-32"
    >
      {/* Ambient field: two fixed washes of light and the faint twelve column
          grid the page is built on. Nothing in here reacts to the cursor. */}
      <div
        className="pointer-events-none absolute inset-0 overflow-clip"
        aria-hidden="true"
      >
        <div className="absolute inset-0 max-sm:hidden bg-[radial-gradient(115%_75%_at_78%_0%,rgba(46,127,219,0.26),transparent_58%)]" />
        {/* On a phone the light sits behind the graphic and is gone by the top
            edge, so the page and the status bar above it are one colour. */}
        <div className="absolute inset-x-0 top-0 h-[26rem] bg-[radial-gradient(50%_36%_at_50%_37%,rgba(46,127,219,0.36),transparent_100%)] sm:hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_55%_at_-8%_100%,rgba(20,80,200,0.16),transparent_55%)]" />
        <div className="absolute inset-0 max-sm:hidden bg-[repeating-linear-gradient(to_right,rgba(255,255,255,0.035)_0_1px,transparent_1px_8.3333%)]" />
      </div>

      {/* The mark, with the network joining it. One fluid width from lg up
          rather than a step per breakpoint: the ring of bubbles has to clear
          the headline, and the headline's right edge barely moves while the
          viewport does, so a step would be right at one width and wrong either
          side of it. */}
      {/* Two elements, not one. The outer holds the responsive opacity, the
          inner the scroll fade: an inline opacity from Framer beats a Tailwind
          class, so with both on one element the graphic sat at full strength
          on phones no matter what the class said. Nested, they multiply. */}
      <div
        className="pointer-events-none absolute top-[7%] right-[1%] hidden w-[clamp(22rem,calc(53vw_-_7.3rem),46rem)] max-w-none lg:block"
        aria-hidden="true"
      >
        <motion.div
          style={reduced ? undefined : { y: fieldY, opacity: fieldOpacity }}
        >
          <LogoField className="h-auto w-full" taps={taps} />
        </motion.div>
      </div>

      <div className="shell relative w-full">
        <div className="max-w-4xl">
          {/* Below lg the graphic leads the page. On a phone it is centred with a
              quiet margin either side, where the light behind it fades out. */}
          <motion.div
            className="mb-6 max-sm:mx-auto max-sm:mt-2 max-sm:w-[86%] sm:mb-9 sm:max-w-[34rem] lg:hidden"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            aria-hidden="true"
          >
            <HeroLoop className="h-auto w-full" />
          </motion.div>

          <h1 className="text-display-lg leading-[1.03] text-white max-sm:text-[clamp(1.9rem,10.3vw,3.25rem)] lg:text-display-xl">
            <RevealLines
              delay={0.14}
              stagger={0.1}
              lines={copy.home.heroLines.map((line, i) => (
                <Accent key={i} text={line} onDark />
              ))}
            />
          </h1>

          <motion.p
            className="lead mt-4 max-w-xl text-white/65 max-sm:text-base max-sm:[text-wrap:wrap] sm:mt-7"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            {copy.home.heroLead}
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-3 max-sm:grid max-sm:grid-cols-2 max-sm:gap-2.5 sm:mt-9"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.66, ease: EASE }}
          >
            <Button
              href="#contact"
              variant="light"
              size="lg"
              withArrow
              className="max-sm:col-span-2"
            >
              {copy.ui.startConversation}
            </Button>
            <Button
              href="#impact"
              variant="outline-dark"
              size="lg"
              className="max-sm:px-3"
            >
              {copy.ui.seeClientImpact}
            </Button>
            {/* The one destination that is a page rather than a section. It
                sits here because people arrive looking for it by name. */}
            <Button
              href="/openstudybuilder"
              variant="outline-dark"
              size="lg"
              className="max-sm:px-3"
            >
              <span className="max-sm:hidden">{copy.ui.exploreOsb}</span>
              <span className="sm:hidden">{copy.ui.exploreOsbShort}</span>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Who already trusts the firm, on the first screen. */}
      <motion.div
        className="shell relative mt-9 pb-8 sm:mt-14 sm:pb-10 md:mt-18 md:pb-12"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.85 }}
      >
        <ClientStrip />
      </motion.div>
    </section>
  );
}
