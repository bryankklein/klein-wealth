import Image from "next/image";
import Link from "next/link";
import { navItems } from "./nav-items";

const footerNavItems = [...navItems, { label: "Contact", href: "/contact" }];

const complianceItems = [
  { label: "Disclosures", href: "/disclosures", external: false },
  {
    label: "CFP® Certification",
    href: "https://www.cfp.net/verify-a-cfp-professional",
    external: true,
  },
  { label: "Form ADV", href: "/form-adv", external: false },
  { label: "Privacy Policy", href: "/privacy-policy", external: false },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-linen pt-10 pb-6 lg:pt-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_0.7fr_0.8fr] lg:gap-16">
          <div className="max-w-md sm:col-span-2 md:col-span-1">
            <Link href="/" className="mb-5 inline-block">
              <Image
                src="/images/klein-wealth-logo.png"
                alt="Klein Wealth Management home"
                width={900}
                height={291}
                sizes="176px"
                className="h-auto w-44"
              />
            </Link>
            <p className="text-foreground text-sm leading-relaxed mb-6">
              Independent fiduciary advice for those who value clarity,
              integrity, and a long-term perspective. Based in St. Johns,
              Florida, near Jacksonville, and meeting in person or virtually.
            </p>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Klein Wealth Management is a registered investment advisor.
              Information presented is for educational purposes only and does
              not intend to make an offer or solicitation for the sale or
              purchase of any specific securities, investments, or investment
              strategies.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase mb-4">
              Navigate
            </p>
            <ul className="space-y-3">
              {footerNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground hover:text-accent transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-accent uppercase mb-4">
              Compliance
            </p>
            <ul className="space-y-3">
              {complianceItems.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground hover:text-accent transition-colors inline-flex items-center"
                    >
                      {item.label}
                      <span className="ml-1 text-xs" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-sm text-foreground hover:text-accent transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} Klein Wealth Management, LLC. All
            rights reserved.
          </p>
          <p>
            Website designed and maintained by{" "}
            <a
              href="https://www.leahkleinmarketing.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4 hover:text-accent"
            >
              Klein Marketing
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
