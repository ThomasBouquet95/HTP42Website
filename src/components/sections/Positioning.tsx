import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/motion/Reveal";
import { Accent } from "@/components/ui/Accent";
import { copy } from "@/content/copy";

/**
 * The statement of intent: what the firm is on the left, how that works on the
 * right, all of it readable without scrolling.
 */
export function Positioning() {
  const { heading, statement, whoWeBring, howItWorks, networkLink } =
    copy.home.positioning;

  return (
    <section aria-labelledby="the-firm-heading" className="section pb-0">
      <div className="shell">
        <h2 id="the-firm-heading" className="sr-only">
          {heading}
        </h2>

        <Reveal className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="max-w-[18ch] text-display-sm leading-[1.08] font-semibold tracking-[-0.028em] text-ink">
              <Accent text={statement} />
            </p>
            <div className="mt-5 max-lg:hidden">
              <ArrowLink href="#network">{networkLink}</ArrowLink>
            </div>
          </div>

          <div className="grid gap-x-10 gap-y-4 text-base leading-relaxed text-ink-400 md:grid-cols-2 lg:col-span-8">
            <p>{whoWeBring}</p>
            <p>{howItWorks}</p>
          </div>

          <div className="lg:hidden">
            <ArrowLink href="#network">{networkLink}</ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
