import Link from "next/link";
import {
  ComplianceHeading,
  CompliancePage,
} from "@/components/compliance-page";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Form ADV Brochure & Filings | Klein Wealth Management",
  description:
    "Read Klein Wealth Management’s Form ADV, Part 2A brochure and Part 2B brochure supplement, covering our services, fees, conflicts and background.",
  path: "/form-adv",
});

const filings = [
  { title: "Form ADV", href: "/forms/form-adv.pdf" },
  { title: "Form ADV Part 2A — Brochure", href: "/forms/form-adv-2a.pdf" },
  {
    title: "Form ADV Part 2B — Brochure Supplement",
    href: "/forms/form-adv-2b.pdf",
  },
];

export default function FormAdvPage() {
  return (
    <CompliancePage
      current="/form-adv"
      title="Form ADV"
      intro="Review the firm’s regulatory filings and advisory disclosures."
    >
      <JsonLd
        data={breadcrumbSchema([{ name: "Form ADV", path: "/form-adv" }])}
      />
      <section className="mb-12">
        <ComplianceHeading>Regulatory documents</ComplianceHeading>
        {/* Approved compliance wording. Do not reword without a review. */}
        <p className="max-w-3xl text-[17px] leading-relaxed">
          Form ADV is the disclosure document that registered investment
          advisors file with securities regulators. Part 2A describes our
          business practices, fees, conflicts of interest, and code of ethics.
          Part 2B covers the background of our advisors.
        </p>
        <ul className="mt-6 border-t border-gold">
          {filings.map((filing) => (
            <li
              key={filing.href}
              className="flex flex-col items-start justify-between gap-4 border-b border-border py-6 sm:flex-row sm:items-center"
            >
              <h3 className="font-serif text-[1.75rem] leading-tight tracking-[-0.025em] text-ink">
                {filing.title}
              </h3>
              <a
                href={filing.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 bg-navy px-6 text-sm font-medium text-white transition-colors hover:bg-accent"
              >
                View PDF <span aria-hidden="true">↗</span>
                <span className="sr-only">
                  of {filing.title} (opens in a new tab)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <ComplianceHeading>Questions about our disclosures?</ComplianceHeading>
        <p className="mb-4">Contact Bryan directly for more information.</p>
        <Link
          href="/contact"
          className="border-b border-gold pb-1 text-sm font-semibold text-accent hover:text-ink"
        >
          Contact us
        </Link>
      </section>
    </CompliancePage>
  );
}
