import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import OsbChatbot from "@/components/OsbChatbot";
import styles from "./osb.module.css";

/**
 * /openstudybuilder — HTP42 OpenStudyBuilder page
 *
 * Content rules for this page:
 * - Public OSB facts and HTP42 positioning only.
 * - No client names, study identifiers, prices or proposal content.
 * - The Community Sandbox (community resource) and paid engagements are kept
 *   visibly separate, in line with the antitrust guidance agreed with the OSB team.
 *
 * Before go-live, resolve every TODO in LINKS.
 */

const SANDBOX_MAIL = "openstudybuilder@htp42.com";

const LINKS = {
  // The project's own documentation asks people to request sandbox access by
  // email, so that is what this does. There is no contact page to send them to
  // any more: the site is one page, and its sections are anchors on it.
  sandboxRequest: `mailto:${SANDBOX_MAIL}?subject=${encodeURIComponent(
    "Request Sandbox Access",
  )}`,
  talkToExpert: "/#contact",
  // The running Community Sandbox, for people who already have an account.
  sandbox: "https://sandbox.openstudybuilder.com/",
  // The CDISC Maturity Navigator, served from public/ at its own address.
  maturity: "/maturity",
  // ProtoReady, which reports a protocol's gaps against the ICH M11 template.
  // Someone else's tool, so it opens in its own tab.
  protoReady: "https://protoready.namatech.eu",
  github: "https://github.com/NovoNordisk-OpenSource/openstudybuilder-solution",
  project: "https://openstudybuilder.com",
  // TODO: still a single issue rather than a newsletter landing page. The OSB
  // project site does not publish one, so this needs the real subscribe URL.
  newsletter:
    "https://www.linkedin.com/pulse/openstudybuilder-43-tiers-webinar-teaser-ddf-recap-phuse-glass-1marf/",
  // Opens that engagement where it now lives, as a row on the one page.
  caseSprint: "/#case-openstudybuilder-sprint-deployment",
  perspective: "/#perspectives",
};

export const metadata: Metadata = {
  title: "OpenStudyBuilder · HTP42",
  description:
    "HTP42 operates the OpenStudyBuilder Community Sandbox and deploys dedicated and production OpenStudyBuilder environments for sponsors.",
};

/** The hero's five ways in. `art` names a file in public/art. */
const actions: {
  label: string;
  href: string;
  art: string;
  tone?: "tileLead" | "tileBlue";
  external?: boolean;
}[] = [
  { label: "Request Sandbox access", href: LINKS.sandboxRequest, art: "access", tone: "tileLead" },
  { label: "Go to OSB Sandbox", href: LINKS.sandbox, art: "sandbox", external: true },
  { label: "Maturity Assessment of your clinical standard", href: LINKS.maturity, art: "maturity", tone: "tileBlue" },
  { label: "Is your protocol ready for ICH M11?", href: LINKS.protoReady, art: "protocol", tone: "tileBlue", external: true },
  { label: "Talk to an OSB expert", href: LINKS.talkToExpert, art: "talk" },
];

const path = [
  {
    stage: "Explore",
    title: "Community Sandbox",
    body: "A shared OpenStudyBuilder environment with the latest release and synthetic data. Free, with access on request.",
    points: [
      "Data refreshed with each OSB release",
      "CDISC Controlled Terminology and Biomedical Concepts preloaded",
      "Suited to learning, demos and workshops",
    ],
    cta: { label: "Request Sandbox access", href: LINKS.sandboxRequest },
    community: true,
  },
  {
    stage: "Evaluate",
    title: "Dedicated Sandbox",
    body: "A private OpenStudyBuilder instance for your organisation, hosted in the cloud, to evaluate with your own standards and studies.",
    points: [
      "Data preserved with each OSB release",
      "Your users, your branding, optional single sign-on",
      "Your terminology loaded and studies configured up to the Schedule of Activities",
      "Hands-on training included",
    ],
  },
  {
    stage: "Deploy",
    title: "Production implementation",
    body: "OpenStudyBuilder installed in your own cloud and connected to the systems around it.",
    points: [
      "Target architecture and deployment in your tenant",
      "Integration through the OSB REST APIs",
      "Sprint-based delivery with validation support",
    ],
    cta: { label: "Read the deployment case", href: LINKS.caseSprint },
  },
  {
    stage: "Operate",
    title: "Governance and run",
    body: "Keep the library trustworthy and the platform current once studies depend on it.",
    points: [
      "Library governance for terminology, concepts, activities and templates",
      "Release upgrades on your schedule",
      "On-demand OSB, graph and CDISC expertise",
    ],
  },
];

const capabilities = [
  ["Controlled Terminology", "CDISC and sponsor terminology, versioned and reusable."],
  ["Biomedical Concepts and Activities", "CDISC Biomedical Concepts linked to the assessments in your studies."],
  ["Syntax templates", "Reusable objectives, endpoints, eligibility criteria and more."],
  ["CRFs", "Maintain data collection standards, with Activity mapping, and fully compatible with the ODM standard."],
  ["Study definitions", "Study design and Schedule of Activities as structured metadata, aligned with USDM."],
  ["APIs", "Every object available through REST APIs for downstream automation."],
];

const training = [
  "OpenStudyBuilder overview",
  "Controlled Terminology",
  "Biomedical and Activity Concepts",
  "Using the OSB APIs",
  "OSB templates",
];

const faq = [
  {
    q: "Is the Community Sandbox free?",
    a: "Yes. HTP42 operates it for the OpenStudyBuilder community. Access is free, and you request an account so we know who is using it.",
  },
  {
    q: "Can I load my own studies into the Community Sandbox?",
    a: "Use it with synthetic or public data only. It is a shared environment: what you create is visible to everyone else with access, each entry is tagged with the email address that made it, and data is reset when a new release is deployed. For your own standards and studies, use a Dedicated Sandbox.",
  },
  {
    q: "Which OpenStudyBuilder version does it run?",
    a: "The latest release. The Sandbox is refreshed as new OSB releases are published.",
  },
  {
    q: "Do I need HTP42 to use OpenStudyBuilder?",
    a: "No. OpenStudyBuilder is open source and you can install it yourself from GitHub. We help when you want a hosted environment, a production deployment or support.",
  },
];

export default function OpenStudyBuilderPage() {
  return (
    <div className={styles.page}>
      {/* Hero: the Sandbox is the primary action */}
      <section className={styles.hero} aria-labelledby="osb-title">
        <div className={styles.heroHead}>
          <p className={styles.kicker}>Clinical Data & Standards</p>
          <h1 id="osb-title" className={styles.title}>
            OpenStudyBuilder, from first login to production.
          </h1>
        </div>

        {/* Beside the headline on a wide screen, directly under it on a narrow
            one. This is a page about something HTP42 runs, so it says who runs
            it before it says anything else, at every width. */}
        <figure className={styles.lead2}>
          <div className={styles.leadWho}>
            <Image
              src="/team/marius-conjeaud-muller.jpg"
              alt=""
              width={224}
              height={224}
              priority
              className={styles.leadPhoto}
            />
            <figcaption>
              <span className={styles.leadName}>Marius Conjeaud</span>
              <span className={styles.leadRole}>OSB Technical Lead</span>
            </figcaption>
          </div>
          <p className={styles.leadBio}>
            Marius Conjeaud is HTP42&apos;s OpenStudyBuilder technical lead. He
            brings deep expertise in OSB architecture, its graph data model and
            CDISC standards, and has led OSB deployments and integrations on
            cloud platforms for global pharmaceutical sponsors.
          </p>
        </figure>

        <div className={styles.heroBody}>
          <p className={styles.lead}>
            OpenStudyBuilder is the open-source clinical metadata repository and
            study builder started by Novo Nordisk. HTP42 operates the public
            Community Sandbox, and deploys and runs dedicated environments for
            sponsors.
          </p>
          {/* Every way in, as one set of tiles. Asking for access leads at
              full width; the two self serve checks carry the accent. */}
          <ul className={styles.tiles}>
            {actions.map(({ label, href, art, tone, external }) => (
              <li key={label} className={tone === "tileLead" ? styles.tileWide : undefined}>
                <Link
                  href={href}
                  className={`${styles.tile} ${tone ? styles[tone] : ""}`}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Image
                    src={`/art/${art}.webp`}
                    alt=""
                    width={1000}
                    height={1000}
                    quality={92}
                    sizes="120px"
                    className={styles.tileArt}
                  />
                  <span className={styles.tileLabel}>{label}</span>
                  {external ? (
                    <ArrowUpRight className={styles.tileArrow} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <ArrowRight className={styles.tileArrow} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <aside className={styles.sandboxCard} aria-label="Community Sandbox at a glance">
          <h2 className={styles.cardTitle}>Community Sandbox</h2>
          <dl className={styles.facts}>
            <div>
              <dt>Version</dt>
              <dd>Latest OSB release</dd>
            </div>
            <div>
              <dt>Data</dt>
              <dd>Synthetic only</dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd>Free, access on request</dd>
            </div>
            <div>
              <dt>Operated by</dt>
              <dd>HTP42, for the OSB community</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Adoption path: the one sequence on the page */}
      <section className={styles.section} aria-labelledby="path-title">
        <h2 id="path-title" className={styles.h2}>
          Start in the Sandbox. Go as far as you need.
        </h2>
        <p className={styles.intro}>
          The OpenStudyBuilder project lists three ways to get the software:
          install it from{" "}
          <a href={LINKS.github} className={styles.inline}>GitHub</a>, use the
          Community Sandbox, or ask HTP42 for a dedicated hosted environment.
          Most organisations move along this path.
        </p>

        <ol className={styles.path}>
          {path.map((step, i) => (
            <li
              key={step.stage}
              className={step.community ? `${styles.step} ${styles.stepCommunity}` : styles.step}
            >
              <span className={styles.marker} aria-hidden="true">{i + 1}</span>
              <p className={styles.stage}>{step.stage}</p>
              <h3 className={styles.h3}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
              <ul className={styles.points}>
                {step.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {step.cta && (
                <Link
                  href={step.cta.href}
                  className={step.community ? styles.primarySmall : styles.textLink}
                >
                  {step.cta.label}
                </Link>
              )}
            </li>
          ))}
        </ol>

        <p className={styles.separation}>
          The Community Sandbox is a shared, best-effort resource for the
          OpenStudyBuilder community. Dedicated, production and support
          engagements are separate services, agreed bilaterally with each
          organisation.
        </p>
      </section>

      {/* What OSB covers: public facts */}
      <section className={styles.section} aria-labelledby="covers-title">
        <h2 id="covers-title" className={styles.h2}>What you can try in OpenStudyBuilder</h2>
        <dl className={styles.capabilities}>
          {capabilities.map(([term, desc]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Training and evidence */}
      <section className={`${styles.section} ${styles.split}`} aria-label="Training and delivery evidence">
        <div>
          <h2 className={styles.h2}>Training</h2>
          <p className={styles.body}>
            Five one-hour, hands-on sessions that take a team from first login
            to working independently. Delivered live and recorded for reuse.
          </p>
          <ol className={styles.modules}>
            {training.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className={styles.h2}>What it takes in practice</h2>
          <ul className={styles.evidence}>
            <li>
              <Link href={LINKS.caseSprint}>OpenStudyBuilder implementation</Link>
              <span>A 26-week, sprint-based production deployment.</span>
            </li>
            <li>
              <Link href={LINKS.perspective}>What an OpenStudyBuilder implementation actually costs you</Link>
              <span>The software is free. The standards and change work is not.</span>
            </li>
          </ul>
        </div>
      </section>

      {/*
        TODO: Accelerators block (OSB MCP server, Semantic Traceability Add-On).
        Publish only once release status is confirmed; outcome-level copy only.
      */}

      {/* Community */}
      <section className={styles.section} aria-labelledby="community-title">
        <h2 id="community-title" className={styles.h2}>Part of the OpenStudyBuilder community</h2>
        <p className={styles.intro}>
          OpenStudyBuilder is evolving into an industry initiative, with an
          alliance model that lets organisations take part as owners,
          contributors, consumers or promoters. The software stays open source
          for everyone.
        </p>
        <ul className={styles.communityLinks}>
          <li><a href={LINKS.project}>OpenStudyBuilder project site</a></li>
          <li><a href={LINKS.github}>Source code on GitHub</a></li>
          <li><a href={LINKS.newsletter}>OpenStudyBuilder newsletter</a></li>
        </ul>
      </section>

      {/* FAQ */}
      <section className={styles.section} aria-labelledby="faq-title">
        <h2 id="faq-title" className={styles.h2}>Questions about the Sandbox</h2>
        <div className={styles.faq}>
          {faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title" className={styles.h2}>See your study design in OpenStudyBuilder.</h2>
        <div className={styles.actions}>
          <Link href={LINKS.sandboxRequest} className={styles.primary}>
            Request Sandbox access
          </Link>
          <Link href={LINKS.talkToExpert} className={styles.secondary}>
            Talk to an OSB expert
          </Link>
        </div>
      </section>

      {/* The assistant, last on the page: it floats over everything once its
          script has loaded, so where it sits in the markup only decides when
          it loads, not where it appears. */}
      <OsbChatbot />
    </div>
  );
}
