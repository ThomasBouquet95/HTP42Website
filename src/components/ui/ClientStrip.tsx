import { clients } from "@/content/site";
import { copy } from "@/content/copy";

/**
 * The client names: one still row, evenly spread, nothing round them. All nine
 * fit across a desktop, so nothing scrolls or is cut off; narrower screens
 * wrap. A real logo is used where public/logos/ has one, and the name is set
 * in type until then.
 */
export function ClientStrip() {
  return (
    <div>
      <h2 className="text-sm text-white/55">
        {copy.home.positioning.clientsHeading}
      </h2>
      <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-between lg:gap-x-4">
        {clients.map((client) => (
          <li key={client.name} className="flex items-center">
            {client.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={client.logo}
                alt={client.name}
                className="h-6 w-auto object-contain opacity-80 brightness-0 invert md:h-7"
              />
            ) : (
              <span className="text-base leading-none font-semibold tracking-[-0.022em] whitespace-nowrap text-white/85 lg:text-lg xl:text-[1.3125rem]">
                {client.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
