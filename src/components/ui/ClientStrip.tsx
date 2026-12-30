import { clients } from "@/content/site";
import { copy } from "@/content/copy";

/**
 * The client names, in a slow continuous rotation that fades at both edges and
 * pauses under the cursor. The set is rendered twice and moved by half its
 * width, so the loop has no seam; the copy is hidden from assistive
 * technology. Under reduced motion the names stand still and wrap.
 *
 * A real logo is used where public/logos/ has one, and the name is set in type
 * until then.
 */
export function ClientStrip() {
  const run = (duplicate: boolean) => (
    <ul
      className={`flex shrink-0 items-center gap-x-10 pr-10 md:gap-x-18 md:pr-18 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:gap-y-3 ${
        duplicate ? "motion-reduce:hidden" : ""
      }`}
      aria-hidden={duplicate || undefined}
    >
      {clients.map((client) => (
        <li key={client.name} className="flex shrink-0 items-center">
          {client.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={client.logo}
              alt={duplicate ? "" : client.name}
              className="h-6 w-auto object-contain opacity-80 brightness-0 invert md:h-7"
            />
          ) : (
            <span className="text-lg leading-tight font-semibold tracking-[-0.022em] whitespace-nowrap text-white/85 md:text-[1.375rem]">
              {client.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h2 className="text-sm text-white/55">
        {copy.home.positioning.clientsHeading}
      </h2>
      <div className="marquee mt-4 overflow-hidden max-sm:-mx-5 sm:mt-5">
        <div className="marquee-track">
          {run(false)}
          {run(true)}
        </div>
      </div>
    </div>
  );
}
