import Script from "next/script";
import { createElement } from "react";

/** The widget's own wording, which otherwise opens with "Need help?". It says
 * AI, because the voice that answers is not one of our people. */
const TEXT = {
  main_label: "Want to learn more?",
  start_call: "Talk to our AI expert",
};

/**
 * The OpenStudyBuilder assistant: an ElevenLabs conversational agent, embedded
 * as a custom element at the foot of the OpenStudyBuilder page.
 *
 * `createElement` with a string tag rather than JSX, because `elevenlabs-convai`
 * is a custom element the widget script defines at runtime. Writing it as JSX
 * would need a declaration merged into `JSX.IntrinsicElements` to satisfy
 * TypeScript; a string tag needs nothing and compiles to the same call.
 *
 * The script is `afterInteractive`, so it loads once the page is usable rather
 * than blocking it. The element renders nothing until the script upgrades it,
 * which is why it is safe to have it in the markup first.
 */
export default function OsbChatbot() {
  return (
    <>
      {createElement("elevenlabs-convai", {
        "agent-id": "agent_2501mb33bdfde0cvmspadxxj04tx",
        "text-contents": JSON.stringify(TEXT),
        "avatar-orb-color-1": "#1450c8",
        "avatar-orb-color-2": "#8ecbff",
      })}
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
      />
    </>
  );
}
