import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const pages = [
  { label: "Disclosures", href: "/disclosures" },
  { label: "Form ADV", href: "/form-adv" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export const CFP_VERIFY_URL = "https://www.cfp.net/verify-a-cfp-professional";

// Shared layout for the Disclosures, Form ADV and Privacy Policy pages.
export function CompliancePage({
  current,
  title,
  intro,
  children,
}: {
  current: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <PageHero eyebrow="Compliance" title={title} intro={intro} />
        <div className="mx-auto max-w-[1108px] px-6 py-9 lg:py-15">
          <nav
            aria-label="Compliance pages"
            className="mb-10 flex flex-wrap gap-x-8 gap-y-1 border-b border-border text-sm font-semibold"
          >
            {pages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                aria-current={page.href === current ? "page" : undefined}
                className="-mb-px border-b-2 border-transparent py-3 text-accent transition-colors hover:text-ink aria-[current=page]:border-gold aria-[current=page]:text-ink"
              >
                {page.label}
              </Link>
            ))}
            <a
              href={CFP_VERIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-accent transition-colors hover:text-ink"
            >
              CFP® Verification <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </nav>
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function ComplianceHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.025em] text-ink lg:text-[2.8rem]">
      {children}
    </h2>
  );
}
