import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  CFP_VERIFY_URL,
  ComplianceHeading,
  CompliancePage,
} from "@/components/compliance-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Disclosures & CFP® Certification | Klein Wealth Management",
  description:
    "General disclosures, CFP® certification details, Form ADV documents and the privacy policy for Klein Wealth Management, LLC in Saint Johns, Florida.",
  path: "/disclosures",
});

// Approved compliance wording. Do not reword without a compliance review.
const generalDisclosures = [
  "This website is for informational and educational purposes only. Nothing on this site should be construed as a solicitation or offer to buy or sell any securities, investments, or investment strategies.",
  "Past performance is not indicative of future results. Investing involves risk, including the possible loss of principal.",
  "Klein Wealth Management, LLC is a registered investment advisor. Charles Schwab serves as the firm's custodian; Klein Wealth Management, LLC is not affiliated with Charles Schwab.",
  "Links to third-party websites are provided as a convenience. Klein Wealth Management, LLC does not endorse the content of any linked site and is not responsible for its accuracy.",
];

const linkStyle =
  "border-b border-gold pb-1 text-sm font-semibold text-accent hover:text-ink";

// The ids keep older links such as /disclosures#adv landing in the right place.
export default function DisclosuresPage() {
  return (
    <CompliancePage
      current="/disclosures"
      title="Disclosures"
      intro="Find information about our professional credentials, regulatory filings and privacy practices."
    >
      <JsonLd
        data={breadcrumbSchema([{ name: "Disclosures", path: "/disclosures" }])}
      />
      <section id="general" className="mb-12 scroll-mt-24">
        <ComplianceHeading>General Disclosures</ComplianceHeading>
        <ul className="mt-5 border-t border-border">
          {generalDisclosures.map((item) => (
            <li key={item} className="border-b border-border py-4">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <ComplianceHeading>Credentials &amp; documents</ComplianceHeading>
        <div className="mt-5 grid border-t border-gold md:grid-cols-2 md:gap-x-9">
          <Item id="cfp" title="CFP® Certification" wide>
            <p className="mb-5 max-w-3xl">
              Certified Financial Planner Board of Standards Center for
              Financial Planning, Inc. owns and licenses the certification marks
              CFP®, CERTIFIED FINANCIAL PLANNER®, and CFP® (with plaque design)
              in the United States to Certified Financial Planner Board of
              Standards, Inc., which authorizes individuals who successfully
              complete the organization&apos;s initial and ongoing certification
              requirements to use the certification marks.
            </p>
            <div className="flex items-center gap-5">
              <Image
                src="/images/cfp-logo-plaque-black-outline.webp"
                alt="CFP® certification mark"
                width={64}
                height={64}
                className="size-16 object-contain"
              />
              <a
                href={CFP_VERIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={linkStyle}
              >
                Verify CFP® certification <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Item>
          <Item id="adv" title="Form ADV">
            <p className="mb-4">
              View the firm’s regulatory filings, including the advisory
              brochure and brochure supplement.
            </p>
            <Link href="/form-adv" className={linkStyle}>
              View Form ADV documents
            </Link>
          </Item>
          <Item id="privacy" title="Privacy Policy">
            <p className="mb-4">
              Learn how the firm collects, uses and protects your information.
            </p>
            <Link href="/privacy-policy" className={linkStyle}>
              Read the privacy policy
            </Link>
          </Item>
        </div>
      </section>
    </CompliancePage>
  );
}

function Item({
  id,
  title,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-24 border-b border-border py-6 ${wide ? "md:col-span-2" : ""}`}
    >
      <h3 className="mb-3 font-serif text-[1.75rem] leading-tight tracking-[-0.025em] text-ink">
        {title}
      </h3>
      {children}
    </div>
  );
}
