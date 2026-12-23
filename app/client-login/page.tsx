import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Client Login: Charles Schwab Access | Klein Wealth",
  description:
    "Klein Wealth Management clients can sign in to their Charles Schwab accounts here. Klein Wealth never collects or stores your Schwab login credentials.",
  path: "/client-login",
});

const SCHWAB_LOGIN_URL = "https://client.schwab.com/";

export default function ClientLoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd
          data={breadcrumbSchema([
            { name: "Client Login", path: "/client-login" },
          ])}
        />
        <PageHero
          eyebrow="Client portal"
          title="Welcome back."
          intro="Access your investment accounts directly through Charles Schwab."
        />
        <section className="py-9 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto grid max-w-[1060px] border-t-[3px] border-gold bg-white shadow-[0_2px_14px_#111e2e09] md:grid-cols-[1.22fr_0.78fr]">
              <div className="px-6 py-8 md:p-8 lg:px-14 lg:py-12">
                <h2 className="mb-4 font-serif text-4xl leading-[1.12] tracking-[-0.03em] text-ink lg:text-[3.25rem]">
                  Access your account
                </h2>
                <p className="mb-7 max-w-lg text-[17px] leading-relaxed">
                  Your investment accounts are held at Charles Schwab. Sign in
                  to view balances, investments, statements and account
                  activity.
                </p>
                <a
                  href={SCHWAB_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 bg-navy px-6 font-semibold text-white transition-colors hover:bg-accent sm:w-auto"
                >
                  Log in to Charles Schwab
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <p className="mt-7 max-w-lg border-t border-border pt-4 text-[13px] text-muted-foreground">
                  You will be redirected to Schwab’s website. Klein Wealth
                  Management does not collect or store your Schwab login
                  credentials.
                </p>
              </div>
              <div className="flex flex-col items-start justify-center bg-linen px-6 py-8 md:p-8 lg:px-10 lg:py-12">
                <h2 className="mb-4 font-serif text-3xl leading-[1.12] tracking-[-0.03em] text-ink lg:text-4xl">
                  Need assistance?
                </h2>
                <p className="mb-3">
                  For help accessing your account, contact Charles Schwab
                  Alliance.
                </p>
                <a
                  href="tel:+18005152157"
                  className="mb-6 text-xl font-semibold text-ink hover:underline"
                >
                  1-800-515-2157
                </a>
                <p className="mb-3">For other questions, we’re here to help.</p>
                <Link
                  href="/contact"
                  className="border-b border-gold pb-1 text-sm font-semibold text-accent hover:text-ink"
                >
                  Contact Klein Wealth Management
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
