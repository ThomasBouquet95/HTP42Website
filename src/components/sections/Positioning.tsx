import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal, DrawRule } from "@/components/motion/Reveal";
import { ClientStrip } from "@/components/ui/ClientStrip";
import { Accent } from "@/components/ui/Accent";
import { copy } from "@/content/copy";

/**
 * The statement of intent. Deliberately one editorial assertion at headline
 * scale: the only place on the site where we simply say what the firm is,
 * without proof alongside it.
 */
export function Positioning() {
  return (
    <section
      aria-labelledby="the-firm-heading"
      className="section relative pb-0"
    >
      <div className="shell">
        <h2 id="the-firm-heading" className="sr-only">
          {copy.home.positioning.heading}
        </h2>

        <DrawRule />

        <div className="pt-9 lg:pt-12">
          <Reveal>
            <p className="max-w-[34ch] text-display-sm font-semibold leading-[1.1] tracking-[-0.028em] text-ink">
              <Accent text={copy.home.positioning.statement} />
            </p>
          </Reveal>

          {/* Two paragraphs of three hundred words used to sit here as a
              pair of unlabelled columns, which is the hardest thing on a page
              to start reading: nothing tells you what either one is for until
              you are a sentence into it. Each gets a rule and a label now, so
              the block can be scanned before it is read. */}
          <Reveal delay={0.1}>
            <div className="mt-12 grid max-w-5xl grid-cols-1 gap-x-14 gap-y-10 md:mt-14 md:grid-cols-2">
              {[
                ["Who we bring", copy.home.positioning.whoWeBring],
                ["How it works", copy.home.positioning.howItWorks],
              ].map(([label, text]) => (
                <div key={label} className="rule pt-5">
                  <h3 className="eyebrow mb-4 text-ink-300">{label}</h3>
                  <p className="body-copy">{text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-11">
              <ArrowLink href="#network">
                {copy.home.positioning.networkLink}
              </ArrowLink>
            </div>
          </Reveal>

          {/* Who we work with */}
          <Reveal delay={0.22}>
            <div className="mt-16 md:mt-20">
              <h3 className="eyebrow mb-5 text-ink-300">{copy.home.positioning.clientsHeading}</h3>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Full width, so the rotation reads as a band rather than a column. */}
      <Reveal delay={0.26}>
        <div className="mt-2">
          <ClientStrip />
        </div>
      </Reveal>
    </section>
  );
}
