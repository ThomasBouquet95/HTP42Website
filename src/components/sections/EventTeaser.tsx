import Image from "next/image";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { copy } from "@/content/copy";

/**
 * The event HTP42 is hosting, as a preview of the site that holds it.
 *
 * It is a band rather than a section of the argument: it sits between the
 * perspectives and the closing invitation, where the page has stopped making
 * its case and is telling you what else is going on. It carries no index,
 * because the numbered sections are the ones the navigation points at and
 * this one is not among them.
 *
 * The photograph is served from here rather than from the event's own host,
 * so the band does not depend on a second site being up, and the optimiser
 * can size it for the viewport like every other image on the page.
 */
export function EventTeaser() {
  const event = copy.home.event;

  return (
    <section id="event" className="section-sm bg-paper-2">
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-10 md:gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow text-ink-300">{event.eyebrow}</p>

            <h2 className="mt-6 max-w-[16ch] text-display-sm leading-[1.04] tracking-[-0.03em] text-ink">
              <Accent text={event.title} />
            </h2>

            <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-ink-400">
              {event.lead}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {event.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-ink/12 px-3.5 py-1.5 text-xs font-medium text-ink-600"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button
                href={event.href}
                withArrow
                target="_blank"
                rel="noreferrer"
              >
                {event.cta}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-ink/10">
              <Image
                src="/events/the-human-signal-eze.jpg"
                alt={event.imageAlt}
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
