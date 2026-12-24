import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "./contact-form";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact a Financial Advisor in St. Johns, FL | Klein Wealth",
  description:
    "Contact Bryan Klein, CFP®, an independent fiduciary financial advisor in St. Johns, FL, to talk about retirement, investments or financial planning.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd
          data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])}
        />
        <PageHero
          eyebrow="Contact"
          title="Let’s talk."
          intro="Whether you’re planning for retirement, navigating a transition or simply have a question, start with a conversation."
        />
        <section className="py-9 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-[1120px] border-t-[3px] border-gold bg-white shadow-[0_2px_14px_#111e2e09] md:grid-cols-[0.8fr_1.2fr]">
              {/* On phones this moves below the form. */}
              <DirectContact />
              <div className="min-w-0 px-6 py-8 md:p-8 lg:px-13 lg:py-11">
                <h2 className="mb-3 font-serif text-3xl leading-[1.12] tracking-[-0.03em] text-ink lg:text-[2.5rem]">
                  Start a conversation.
                </h2>
                <p className="mb-6">
                  Tell us a little about yourself and what you’d like to
                  discuss. We’ll be in touch within a few business days.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function DirectContact() {
  return (
    <div className="order-last min-w-0 bg-linen px-6 py-8 md:order-first md:p-8 lg:px-11 lg:py-11">
      <h2 className="mb-3 font-serif text-3xl leading-[1.12] tracking-[-0.03em] text-ink lg:text-[2.5rem]">
        Get in touch.
      </h2>
      <p>
        Prefer to connect directly? Reach out to Bryan Klein, CFP®, to discuss
        your questions and next steps.
      </p>
      <dl className="mt-7 border-b border-[#cfc5b1]">
        {[
          ["Email", "bryan@klein-wealth.com", "mailto:bryan@klein-wealth.com"],
          ["Phone", "904-910-1426", "tel:+19049101426"],
        ].map(([label, text, href]) => (
          <div key={label} className="border-t border-[#cfc5b1] py-4">
            <dt className="mb-1 text-xs font-semibold tracking-[0.12em] text-accent uppercase">
              {label}
            </dt>
            <dd className="text-lg font-semibold [overflow-wrap:anywhere] text-ink">
              <a href={href} className="hover:underline">
                {text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 mb-3">
        Already a client? Access your investment accounts through the client
        portal.
      </p>
      <Link
        href="/client-login"
        className="border-b border-gold pb-1 text-sm font-semibold text-accent hover:text-ink"
      >
        Client login
      </Link>
    </div>
  );
}
