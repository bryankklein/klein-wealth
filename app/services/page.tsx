import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/page-hero";
import { SectionIntro } from "@/components/section-intro";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Retirement Planning & Investment Management | Klein Wealth",
  description:
    "Fee-only financial planning, retirement planning, investment management and tax-aware strategies from an independent fiduciary in St. Johns, Florida.",
  path: "/services",
});

const services = [
  {
    id: "financial-planning",
    title: "Comprehensive Financial Planning",
    summary:
      "A personalized written plan for your finances today and the future you envision.",
    details: [
      "Cash flow and retirement projections",
      "Investment allocation and financial goals",
      "Tax strategy, insurance and estate considerations",
      "Annual review and updates as life changes",
    ],
  },
  {
    id: "investment-management",
    title: "Investment Management",
    summary:
      "Disciplined portfolio management guided by your plan, not short-term market noise.",
    details: [
      "Discretionary portfolio management and allocation",
      "Emphasis on low-cost, tax-efficient strategies",
      "Disciplined rebalancing and quarterly reviews",
      "Independent custody at Charles Schwab",
    ],
  },
  {
    id: "retirement-income",
    title: "Retirement Income Planning",
    summary:
      "A strategy to help translate your accumulated savings into sustainable retirement income.",
    details: [
      "Retirement timing, expenses and income needs",
      "Social Security considerations",
      "Withdrawal sequencing across taxable and tax-deferred accounts",
      "Healthcare costs and longevity planning",
    ],
  },
  {
    id: "tax-aware",
    title: "Tax-Aware Strategies",
    summary:
      "Thoughtful tax considerations integrated into your investment and financial decisions.",
    details: [
      "Coordination with your CPA",
      "Asset location and tax-loss harvesting",
      "Roth conversion considerations",
      "Charitable giving and major financial transitions",
    ],
  },
];

const steps = [
  {
    title: "Listen",
    body: "We begin with a conversation about your goals, family, obligations and priorities before we make recommendations.",
  },
  {
    title: "Plan",
    body: "We create a written financial strategy that accounts for life’s transitions, including retirement, business sales and family responsibilities.",
  },
  {
    title: "Steward",
    body: "We manage your investments, review your plan regularly and coordinate with your other advisors as your needs evolve.",
  },
];

const deliverables = [
  {
    title: "A written financial plan",
    body: "Goals, projections, allocation, taxes and recommendations reviewed annually.",
  },
  {
    title: "Quarterly portfolio reviews",
    body: "Performance, allocation changes and rebalancing activity reported each quarter.",
  },
  {
    title: "Annual planning meeting",
    body: "A dedicated review of your plan, assumptions, goals and life changes.",
  },
  {
    title: "Coordination with professionals",
    body: "We work with your CPA, attorney and other advisors so your financial decisions align.",
  },
  {
    title: "Direct access",
    body: "Calls, emails and meetings as needed, without service tiers or junior-associate barriers.",
  },
  {
    title: "Independent custody",
    body: "Your assets are held at Charles Schwab; we manage them on your behalf without taking possession of them.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd
          data={breadcrumbSchema([{ name: "Services", path: "/services" }])}
        />
        <PageHero
          eyebrow="Our Services"
          title={
            <>
              Wealth, thoughtfully
              <br />
              managed.
            </>
          }
          intro="Financial planning and investment management built around your life, your priorities and your long-term goals."
        />
        <WhatWeOffer />
        <Approach />
        <Process />
        <Deliverables />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

function WhatWeOffer() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionIntro
          eyebrow="What We Offer"
          title="One plan. Every piece."
          intro="Comprehensive, coordinated guidance for the financial decisions that matter most."
        />
        <div className="grid border-t border-gold md:grid-cols-2 md:gap-x-13">
          {services.map((service) => (
            <details
              key={service.id}
              id={service.id}
              className="group scroll-mt-24 border-b border-gold py-7"
            >
              <summary className="relative block cursor-pointer list-none pr-12 [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-[1.7rem] leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-accent lg:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md">{service.summary}</p>
                <span className="mt-3 inline-block text-[13px] font-semibold text-accent group-open:hidden">
                  Explore service
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-1 text-3xl leading-tight font-light text-slate"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <ul className="mt-5 list-disc space-y-2 border-l-2 border-gold bg-white py-4 pr-5 pl-10">
                {service.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="border-y border-border bg-linen py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-15 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            Our Approach
          </p>
          <h2 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-ink lg:text-[2.75rem]">
            Fee-only.
            <br />
            No commissions.
          </h2>
        </div>
        <div>
          <p className="max-w-xl text-[17px] leading-relaxed">
            Our compensation comes directly from the clients we serve, not from
            product manufacturers, brokerages or insurers. We focus on your best
            interests and explain what you pay, what you receive and why we
            recommend each strategy.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-accent">
            {[
              "Transparent fees",
              "No revenue sharing",
              "No products to push",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-gold"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionIntro
          eyebrow="Our Process"
          title="How we work together."
          intro="We start with your life, build a flexible plan and stay by your side as circumstances change."
        />
        <ol className="grid divide-y divide-gold border-t border-gold md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-8">
          {steps.map((step) => (
            <li
              key={step.title}
              className="py-6 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-8"
            >
              <h3 className="mb-3 font-serif text-[1.7rem] leading-tight tracking-[-0.025em] text-ink lg:text-[2rem]">
                {step.title}
              </h3>
              <p className="leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Deliverables() {
  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionIntro
          eyebrow="What You Receive"
          title="Clarity at every step."
          intro="Practical deliverables and ongoing access, not just conversations."
        />
        <div className="grid border-t border-gold sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
          {deliverables.map((item) => (
            <article key={item.title} className="border-b border-gold py-6">
              <h3 className="mb-2 font-serif text-[1.65rem] leading-tight tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
