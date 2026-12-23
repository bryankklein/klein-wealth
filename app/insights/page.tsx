import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/page-hero";
import { SectionIntro } from "@/components/section-intro";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { formatDate } from "@/lib/format-date";
import { client } from "@/sanity/lib/client";
import { postsListQuery } from "@/sanity/lib/queries";
import { ArticleList } from "./article-list";
import { Calculators } from "./calculators";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Financial Insights & Retirement Calculators | Klein Wealth",
  description:
    "Articles on markets, investing and retirement by Bryan Klein, CFP®, plus free calculators for retirement savings, 401(k), income and Social Security.",
  path: "/insights",
});

// Refresh from Sanity every 60 seconds.
export const revalidate = 60;

type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
};

export default async function InsightsPage() {
  const posts = await client.fetch<PostListItem[]>(
    postsListQuery,
    {},
    { next: { tags: ["post"] } },
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd
          data={breadcrumbSchema([{ name: "Insights", path: "/insights" }])}
        />
        <PageHero
          eyebrow="Knowledge & perspective"
          title={
            <>
              Insights &<br />
              resources.
            </>
          }
          intro="Practical perspectives and interactive tools to help you think more clearly about your wealth and the life you’re planning."
        />
        <nav
          aria-label="On this page"
          className="border-b border-border bg-linen"
        >
          <div className="mx-auto flex max-w-7xl gap-6 px-6 text-[15px] font-semibold text-ink sm:gap-10 lg:px-8">
            {[
              ["#articles", "Articles"],
              ["#calculators", "Financial calculators"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="border-b-2 border-transparent py-4 transition-colors hover:border-gold"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
        <section id="articles" className="scroll-mt-20 py-12 lg:py-18">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionIntro
              eyebrow="From Bryan Klein"
              title="Latest insights"
              intro="Perspectives on markets, retirement and the financial decisions that matter most."
            />
            {posts.length > 0 ? (
              <ArticleList
                articles={posts.map((post) => ({
                  id: post._id,
                  title: post.title,
                  href: `/insights/${post.slug}`,
                  date: formatDate(post.publishedAt),
                  isoDate: post.publishedAt,
                  excerpt: post.excerpt,
                }))}
              />
            ) : (
              <p>No insights published yet. Check back soon.</p>
            )}
          </div>
        </section>
        <section
          id="calculators"
          className="scroll-mt-20 border-y border-border bg-white py-12 lg:py-18"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionIntro
              eyebrow="Plan with perspective"
              title="Financial calculators"
              intro="Explore different assumptions, compare possibilities and prepare for a more informed conversation about your financial future."
            />
            <Calculators />
            <p className="mt-6 max-w-4xl text-[13px] leading-relaxed text-muted-foreground">
              These tools provide hypothetical educational illustrations, not
              individualized financial, investment or tax advice. Results depend
              on assumptions and do not guarantee future performance. Review
              actual plan limits, taxes, fees and eligibility with your
              professionals. Inputs are processed in your browser.
            </p>
          </div>
        </section>
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}
