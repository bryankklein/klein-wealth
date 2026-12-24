import Image from "next/image";
import type { ReactNode } from "react";
import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { bryanSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Bryan Klein, CFP®: Fiduciary Advisor in St. Johns, FL",
  description:
    "Meet Bryan Klein, CFP®, founder of Klein Wealth Management and an independent, fee-only fiduciary financial advisor in St. Johns, near Jacksonville, FL.",
  path: "/about",
});

const tenets = [
  "As fiduciaries, we will put our clients' interests first, ahead of our own.",
  "We will avoid conflicts of interest whenever possible, and will disclose any unavoidable conflicts of interest should they arise.",
  "We will serve our clients with integrity, objectivity, honesty, and professionalism.",
  "We will provide full and fair disclosure of all fees charged to clients.",
  "We will provide our written privacy policy, code of ethics, business practices, and professional responsibilities.",
  "We will invest our own assets in the same portfolios that we recommend to clients.",
];

const values = [
  {
    title: "Fee-Only Fiduciary",
    body: "Advice focused on your interests, not product sales.",
  },
  {
    title: "Personalized Planning",
    body: "A financial strategy designed around your life and priorities.",
  },
  {
    title: "Long-Term Relationships",
    body: "Ongoing guidance through the important decisions and transitions of life.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
        <JsonLd data={bryanSchema} />
        <PageHero
          eyebrow="About Klein Wealth Management"
          title={
            <>
              Personal advice.
              <br />
              Lasting relationships.
            </>
          }
          intro="Independent financial guidance centered on your goals, your family and the life you envision."
        />
        <BryanProfile />
        <LeahProfile />
        <FiduciaryPromise />
        <Values />
        <ClosingCta />
        <ComplianceDisclosure />
      </main>
      <SiteFooter />
    </div>
  );
}

function Portrait({
  src,
  name,
  role,
}: {
  src: string;
  name: string;
  role: string;
}) {
  return (
    <aside className="w-full max-w-[390px]">
      <div className="relative aspect-4/5 bg-linen">
        <Image
          src={src}
          alt={`${name}, ${role}`}
          fill
          sizes="(max-width: 767px) 100vw, 390px"
          className="object-cover"
        />
      </div>
      <div className="border-b border-gold pt-6 pb-5">
        <p className="font-serif text-[1.7rem] leading-tight text-ink">
          {name}
        </p>
        <p className="mt-1 text-sm text-accent">{role}</p>
      </div>
    </aside>
  );
}

function Bio({
  role,
  firstName,
  children,
}: {
  role: string;
  firstName: string;
  children: ReactNode;
}) {
  return (
    <article>
      <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
        {role}
      </p>
      <h2 className="mb-6 font-serif text-4xl leading-[1.1] tracking-[-0.03em] text-ink lg:text-5xl">
        Meet {firstName}
      </h2>
      <div className="mb-7 h-0.5 w-21 bg-gold" />
      <div className="max-w-3xl space-y-5 leading-[1.8]">{children}</div>
    </article>
  );
}

function BryanProfile() {
  return (
    <section className="py-12 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-9 px-6 md:grid-cols-[minmax(220px,390px)_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <Portrait
          src="/images/bryan-klein.webp"
          name="Bryan Klein"
          role="Principal Wealth Advisor, CFP® Professional, M.S."
        />
        <Bio
          role="Principal Wealth Advisor, CFP® Professional, M.S."
          firstName="Bryan"
        >
          <p>
            After graduating from Texas Tech in 2001 with a degree in business
            economics, Bryan discovered his passion for breaking down complex
            financial concepts into simple, actionable steps. In 2002, he began
            his career as a financial advisor, where he quickly learned the
            importance of planning. Witnessing the devastating effects of the
            tech bubble on unprepared clients cemented his belief that
            &ldquo;failing to plan is planning to fail.&rdquo;
          </p>
          <p>
            Bryan worked with American Express and TD Waterhouse (now Schwab)
            before finding greater challenges at Fidelity Investments. During
            his time there, he earned a Master of Science in Finance from Boston
            University and completed his CERTIFIED FINANCIAL PLANNER™ (CFP®)
            designation. More importantly, he recognized the value of forming
            long-term relationships with clients seeking transparent and
            unbiased financial advice.
          </p>
          <p>
            In 2019, Bryan founded Klein Wealth Management, LLC, to offer more
            personalized financial planning and investment strategies.
            Partnering with Charles Schwab as his custodian, Bryan is proud to
            prioritize his clients&apos; best interests with planning over
            products. He takes pride in simplifying complex financial matters so
            his clients can understand how and why they can achieve their goals.
          </p>
          <p>
            Outside of work, Bryan enjoys spending time with his wife, two
            teenage daughters, running, surfing and volunteering for the SIFMA
            Foundation — which is dedicated to helping students achieve
            financial literacy.
          </p>
          <CfpCredentialBadge />
        </Bio>
      </div>
    </section>
  );
}

function CfpCredentialBadge() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-12 h-12 lg:w-14 lg:h-14 flex-shrink-0">
        <Image
          src="/images/cfp-logo-plaque-black-outline.webp"
          alt="CFP® certification mark"
          fill
          className="object-contain"
        />
      </div>
      <a
        href="https://www.cfp.net/verify-a-cfp-professional"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-accent hover:text-ink transition-colors"
      >
        Verify CFP® certification
        <span className="ml-1" aria-hidden="true">
          ↗
        </span>
      </a>
    </div>
  );
}

function LeahProfile() {
  return (
    <section className="border-t border-border bg-white py-12 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-9 px-6 md:grid-cols-[minmax(0,1fr)_minmax(220px,350px)] lg:gap-20 lg:px-8">
        <div className="md:order-last">
          <Portrait
            src="/images/leah-klein.jpg"
            name="Leah Klein"
            role="Director of Marketing"
          />
        </div>
        <Bio role="Director of Marketing" firstName="Leah">
          <p>
            As the founder and owner of Klein Marketing, Leah oversees the
            digital presence of Klein Wealth Management, including website
            development, branding and marketing strategy. She enjoys combining
            creativity and technology to ensure the firm’s online presence
            reflects its values and personalized approach to financial planning.
          </p>
          <p>
            Leah also enjoys accompanying Bryan on trips to visit clients,
            appreciating the opportunity to build personal connections along the
            way.
          </p>
          <p>
            Outside of work, Leah enjoys spending time with her family,
            traveling, practicing yoga and pursuing creative projects.
          </p>
        </Bio>
      </div>
    </section>
  );
}

function FiduciaryPromise() {
  return (
    <section
      id="fiduciary-promise"
      className="scroll-mt-20 border-t border-border py-12 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
            Our Philosophy
          </p>
          <h2 className="mb-6 font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-ink lg:text-[2.75rem]">
            The Fiduciary Promise
          </h2>
          <div className="leading-[1.8]">
            <p>
              Doing the right thing is the only thing to do. In an industry
              often driven by commissions and product sales, we chose a
              different path — acting as fiduciaries on every piece of financial
              advice we give, operating with transparency, avoiding conflicts of
              interest, and putting the client first.
            </p>
          </div>
        </div>
        <div>
          <p className="mb-3 font-semibold text-ink">
            The tenets under which we operate:
          </p>
          <ul className="border-t border-gold">
            {tenets.map((tenet) => (
              <li key={tenet} className="border-b border-gold py-4">
                {tenet}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <p>
              The result of our fiduciary promise is that we will act as
              champions for our clients&apos; best interests.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="border-t border-border bg-linen py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-9 grid gap-4 md:grid-cols-2 md:items-center md:gap-12">
          <h2 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-ink lg:text-[2.75rem]">
            A thoughtful approach to wealth.
          </h2>
          <p className="max-w-xl text-[17px] leading-relaxed">
            Personal relationships, clear guidance and a long-term perspective
            are at the heart of Klein Wealth Management.
          </p>
        </div>
        <div className="grid divide-y divide-gold border-t border-gold md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-8">
          {values.map((value) => (
            <article
              key={value.title}
              className="py-6 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-7"
            >
              <h3 className="mb-3 font-serif text-[1.7rem] leading-tight tracking-[-0.02em] text-ink lg:text-4xl">
                {value.title}
              </h3>
              <p>{value.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComplianceDisclosure() {
  return (
    <section className="py-8 lg:py-10 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-4xl text-muted-foreground text-xs leading-relaxed space-y-3">
          <p>
            Certified Financial Planner Board of Standards Center for Financial
            Planning, Inc. owns and licenses the certification marks CFP®,
            CERTIFIED FINANCIAL PLANNER®, and CFP® (with plaque design) in the
            United States to Certified Financial Planner Board of Standards,
            Inc., which authorizes individuals who successfully complete the
            organization&apos;s initial and ongoing certification requirements
            to use the certification marks.
          </p>
          <p>
            Klein Wealth Management, LLC is a registered investment advisor.{" "}
            <a
              href="https://adviserinfo.sec.gov/firm/summary/307078"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-ink transition-colors"
            >
              View our Form ADV
              <span className="ml-1" aria-hidden="true">
                ↗
              </span>
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
