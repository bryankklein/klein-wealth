import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/closing-cta";
import { HeroVideo } from "@/components/hero-video";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { formatMonthYear } from "@/lib/format-date";
import { client } from "@/sanity/lib/client";
import { recentPostsQuery } from "@/sanity/lib/queries";
import { JsonLd } from "@/components/json-ld";
import { firmSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Financial Advisor in St. Johns, FL | Klein Wealth Management",
  description:
    "Independent fiduciary financial advisor in St. Johns, FL, providing personalized financial planning and wealth management in person and virtually.",
  path: "",
});

export const revalidate = 60;

type RecentPost = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
};

const sectionHeading =
  "font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-ink lg:text-5xl";
const textLink =
  "border-b border-transparent py-1 text-[15px] font-semibold text-accent transition-colors hover:border-gold";

export default async function HomePage() {
  const recentPosts = await client.fetch<RecentPost[]>(
    recentPostsQuery,
    {},
    { next: { tags: ["post"] } },
  );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="main">
        <JsonLd data={firmSchema} />
        <Hero />
        <Credentials />
        <Chapters />
        <WhatMatters />
        <ServiceList />
        {recentPosts.length > 0 && <RecentInsights posts={recentPosts} />}
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[600px] items-end overflow-hidden bg-navy md:min-h-[clamp(510px,68vh,730px)] md:items-center">
      <Image
        src="/images/hero-beach.jpg"
        alt="Older couple walking hand in hand along the shoreline"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[57%_center] md:object-center"
      />
      <HeroVideo />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy/95 via-navy/65 via-40% to-transparent to-85% md:bg-linear-to-r md:from-navy/85 md:via-navy/60 md:to-navy/5" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 pb-24 md:py-20 lg:px-8">
        <div className="max-w-xl text-white">
          <h1 className="font-serif text-[clamp(2.6rem,4.8vw,4.75rem)] leading-none tracking-[-0.04em]">
            Your wealth.
            <br />
            Your life.
          </h1>
          <p className="mt-6 max-w-sm font-serif text-xl leading-snug lg:text-2xl">
            Independent financial planning for the life you envision.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-12 items-center border border-white px-6 text-sm font-medium transition-colors hover:bg-white hover:text-navy"
          >
            Schedule a Conversation
          </Link>
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section aria-label="Credentials" className="bg-linen py-5 lg:py-6">
      <ul className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-gold px-3 text-center font-serif text-sm text-ink sm:text-lg lg:px-8 lg:text-xl">
        {[
          "20+ Years of Experience",
          "CFP® Professional",
          "Fee-Only Fiduciary",
        ].map((item) => (
          <li key={item} className="flex items-center justify-center px-2">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

const chapters = [
  {
    title: "Preparing for Retirement",
    body: "Create a clear plan for your next chapter.",
    href: "/services#financial-planning",
  },
  {
    title: "Living in Retirement",
    body: "Navigate income, investments and life’s transitions.",
    href: "/services#retirement-income",
  },
  {
    title: "Planning Your Legacy",
    body: "Help protect what you’ve built for those you love.",
    href: "/services#financial-planning",
  },
];

function Chapters() {
  return (
    <section className="py-14 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-4xl text-center lg:mb-12">
          <h2 className={sectionHeading}>A plan for every chapter of life.</h2>
          <p className="mt-4 text-lg">
            Personalized guidance as your priorities evolve.
          </p>
        </div>
        <div className="grid divide-y divide-gold border-t border-gold md:grid-cols-3 md:divide-x md:divide-y-0 md:pt-8">
          {chapters.map((chapter) => (
            <article
              key={chapter.title}
              className="flex flex-col items-start py-7 md:px-6 md:py-0 md:first:pl-0 md:last:pr-0 lg:px-9"
            >
              <h3 className="max-w-64 font-serif text-[1.7rem] leading-tight tracking-[-0.025em] text-ink lg:text-[2rem]">
                {chapter.title}
              </h3>
              <p className="mt-4 mb-5 max-w-xs">{chapter.body}</p>
              <Link
                href={chapter.href}
                aria-label={`Learn more: ${chapter.title}`}
                className={`mt-auto ${textLink}`}
              >
                Learn More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatMatters() {
  return (
    <section className="relative overflow-hidden bg-linen md:flex md:min-h-[565px] md:items-center md:py-8">
      {/* Phones: photo on top, card below, so the card never covers faces. */}
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
        <Image
          src="/images/family-lunch.jpg"
          alt="Three generations of a family sharing lunch on a terrace above a lake"
          fill
          sizes="(max-width: 767px) 135vw, 100vw"
          className="object-cover object-[92%_center] md:object-center"
        />
      </div>
      <div className="relative mx-auto -mt-8 w-full max-w-7xl px-6 pb-10 md:mt-0 md:pb-0 lg:px-8">
        <div className="bg-ivory/98 md:max-w-[430px] p-7 shadow-[0_10px_35px_rgba(17,30,46,0.08)] md:w-[46%] md:p-8 lg:px-10">
          <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.03em] text-ink lg:text-[2.9rem]">
            Built around what matters most.
          </h2>
          <ul className="mt-5 mb-6 font-serif text-lg text-ink">
            {[
              "A personalized financial plan",
              "Disciplined investment management",
              "Ongoing fiduciary guidance",
            ].map((item) => (
              <li key={item} className="border-b border-gold py-2.5">
                {item}
              </li>
            ))}
          </ul>
          <Link href="/services" className={textLink}>
            Discover Our Approach
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceList() {
  return (
    <section className="bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <h2 className={`text-center ${sectionHeading}`}>
          A more connected approach to wealth.
        </h2>
        <p className="mx-auto mt-5 mb-9 max-w-3xl text-center text-lg">
          Klein Wealth Management is an independent, fee-only fiduciary
          financial advisor in St. Johns, Florida, near Jacksonville. We bring
          financial planning, retirement planning and investment management
          together, in person or as your virtual financial advisor.
        </p>
        <ul className="grid md:grid-cols-2 md:gap-x-14">
          {[
            { label: "Financial Planning", id: "financial-planning" },
            { label: "Investment Management", id: "investment-management" },
            { label: "Retirement Income Planning", id: "retirement-income" },
            { label: "Tax-Aware Strategies", id: "tax-aware" },
          ].map((service) => (
            <li key={service.id} className="border-b border-gold">
              <Link
                href={`/services#${service.id}`}
                className="block pt-4 pb-3 font-serif text-xl text-ink transition-colors hover:text-accent lg:text-2xl"
              >
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RecentInsights({ posts }: { posts: RecentPost[] }) {
  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl tracking-[-0.025em] text-ink lg:text-4xl">
            Recent insights
          </h2>
          <Link href="/insights" className={textLink}>
            View all insights →
          </Link>
        </div>
        <div className="grid divide-y divide-border border-y border-gold md:grid-cols-3 md:divide-x md:divide-y-0">
          {posts.map((post) => (
            <article
              key={post._id}
              className="py-6 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <time dateTime={post.publishedAt} className="text-xs text-accent">
                {formatMonthYear(post.publishedAt)}
              </time>
              <h3 className="mt-2 font-serif text-xl leading-snug text-ink">
                <Link
                  href={`/insights/${post.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {post.title}
                </Link>
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
