import type { Metadata } from "next";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import {
  Eyebrow,
  Prose,
  Section,
  SectionHeading,
  TextLink,
} from "../components/ui";
import { company, contact } from "../site";

/**
 * /contact — replaces the self-referential `#contact` anchor.
 *
 * Deliberately has no form. There is no backend endpoint on this site, and a
 * form that silently discards a message is worse than no form: the sender
 * believes they have made contact. Every route here is a direct mailto or tel
 * link, which also means the visitor keeps a copy of what they sent.
 *
 * Only verified details appear. No social links — the previously published
 * LinkedIn and X URLs are unverified, and a dead social link is a credibility
 * leak (blueprint §18.6).
 */

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach MetaMersist directly — by email or phone. No form, no queue, no demo booking: a real person reads what you send.",
  openGraph: {
    title: "Contact MetaMersist",
    description:
      "Reach MetaMersist directly by email or phone. A real person reads what you send.",
    type: "website",
    url: "/contact",
  },
};

/** `tel:` needs the number unspaced; the label keeps its readable spacing. */
const telHref = `tel:${contact.phone.replace(/\s+/g, "")}`;

const CHANNELS = [
  {
    label: "General enquiries",
    detail: "Product questions, partnerships, press, or anything else.",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    label: "Child safety and reports",
    detail:
      "Reports of child sexual abuse material, or any safety concern arising in one of our apps. These are read as a priority.",
    value: contact.safetyEmail,
    href: `mailto:${contact.safetyEmail}`,
  },
  {
    label: "Phone",
    detail: "Indian business hours.",
    value: contact.phone,
    href: telHref,
  },
];

export default function ContactPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />

      <main id="main" className="flex-1">
        {/* ---------------------------------------------------------------
            Hero.
            --------------------------------------------------------------- */}
        <Section
          measure="full"
          className="pt-16 pb-16 sm:pt-24 lg:pt-32 lg:pb-20"
          labelledBy="contact-hero"
        >
          <Eyebrow>Contact</Eyebrow>
          <h1
            id="contact-hero"
            className="mt-6 max-w-[18ch] text-4xl font-semibold tracking-tight text-ink text-balance sm:text-display-md lg:text-display-lg"
          >
            Write to us. A real person reads it.
          </h1>
          <p className="mt-8 max-w-measure text-lg leading-[1.65] text-ink-secondary text-pretty">
            There is no form on this page, and no queue behind it. Email or call
            directly — you keep a copy of what you sent, and it reaches the
            people who build these products rather than a ticketing system.
          </p>
        </Section>

        {/* ---------------------------------------------------------------
            Channels. Direct mailto and tel links only.
            --------------------------------------------------------------- */}
        <Section
          id="channels"
          bordered
          className="py-16 lg:py-24"
          labelledBy="channels-heading"
        >
          <SectionHeading id="channels-heading" className="sr-only">
            How to reach us
          </SectionHeading>

          <dl className="border-t border-rule">
            {CHANNELS.map((channel) => (
              <div
                key={channel.label}
                className="grid gap-x-16 gap-y-3 border-b border-rule py-8 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:py-10"
              >
                <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
                  {channel.label}
                </dt>
                <dd className="max-w-measure">
                  <a
                    href={channel.href}
                    className="text-xl font-medium tracking-tight text-ink underline decoration-rule-strong underline-offset-[6px] transition-colors duration-200 hover:decoration-accent sm:text-2xl"
                  >
                    {channel.value}
                  </a>
                  <p className="mt-3 text-base leading-[1.7] text-ink-secondary">
                    {channel.detail}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ---------------------------------------------------------------
            What to expect. Honest about what does and doesn't happen next.
            --------------------------------------------------------------- */}
        <Section
          id="what-happens"
          bordered
          measure="reading"
          className="py-16 lg:py-24"
          labelledBy="what-happens-heading"
        >
          <Eyebrow>What happens next</Eyebrow>
          <SectionHeading id="what-happens-heading" className="mt-5">
            What we can and can&rsquo;t offer
          </SectionHeading>

          <div className="mt-10 space-y-6">
            <Prose>
              We are a small team. Your message is read by someone who works on
              the thing you are writing about, which is the reason we haven&rsquo;t
              put an autoresponder in front of it.
            </Prose>
            <Prose>
              We don&rsquo;t run scheduled demos, and there is nothing to sign in
              to on this site. If you want to see how something works, say so and
              we&rsquo;ll arrange it properly rather than pointing you at a
              booking page.
            </Prose>
            <Prose>
              If you are writing about a specific product, naming it in the
              subject line gets it to the right person faster.
            </Prose>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <TextLink href="/products">All products</TextLink>
            <TextLink href="/technology">How we build</TextLink>
          </div>
        </Section>

        {/* ---------------------------------------------------------------
            Entity. The legal name appears here and in the policies only.
            --------------------------------------------------------------- */}
        <Section
          id="entity"
          bordered
          className="py-16 lg:py-24"
          labelledBy="entity-heading"
        >
          <Eyebrow>The entity</Eyebrow>
          <SectionHeading id="entity-heading" className="mt-5 text-2xl sm:text-3xl lg:text-3xl">
            {company.legalName}
          </SectionHeading>
          <p className="mt-6 max-w-measure text-base leading-[1.7] text-ink-secondary">
            Based in India. Our privacy and data-deletion policies for each
            product are linked in the footer of every page; data-deletion
            requests can be made through the process described in the policy for
            the product concerned.
          </p>
        </Section>
      </main>

      <Footer />
    </>
  );
}
