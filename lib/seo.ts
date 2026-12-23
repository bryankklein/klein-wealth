import type { Metadata } from "next";

export const SITE_URL = "https://www.klein-wealth.com";
const SITE_NAME = "Klein Wealth Management";

const sharingImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Klein Wealth Management. Your wealth. Your life.",
};

// Title, description, official address (canonical) and social sharing tags.
// Aim for titles of about 50-60 characters and descriptions of 140-155.
export function pageMetadata({
  title,
  description,
  path,
  article,
}: {
  title: string;
  description?: string;
  path: string;
  article?: { publishedTime: string; image?: string };
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const images = article?.image ? [article.image] : [sharingImage];
  const shared = { siteName: SITE_NAME, locale: "en_US", url, title, images };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: article
      ? {
          ...shared,
          description,
          type: "article",
          publishedTime: article.publishedTime,
          authors: [`${SITE_URL}/about`],
        }
      : { ...shared, description, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

// Shortens long text at a word break so search results don't cut it off.
export function shorten(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.]+$/, "")}…`;
}

const FIRM_ID = `${SITE_URL}/#firm`;
const BRYAN_ID = `${SITE_URL}/about#bryan-klein`;

// Facts search engines can read. Only verified information belongs here:
// no ratings, awards or states where the firm is not registered. The street
// address is left out on purpose because it is a private residence.
export const firmSchema = {
  "@context": "https://schema.org",
  "@type": ["FinancialService", "Organization"],
  "@id": FIRM_ID,
  name: SITE_NAME,
  legalName: "Klein Wealth Management, LLC",
  url: SITE_URL,
  logo: `${SITE_URL}/images/klein-wealth-logo.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Independent, fee-only fiduciary firm in St. Johns, Florida, offering financial planning, retirement planning and investment management.",
  telephone: "+1-904-910-1426",
  email: "bryan@klein-wealth.com",
  foundingDate: "2019",
  founder: { "@id": BRYAN_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Saint Johns",
    addressRegion: "FL",
    postalCode: "32259",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "St. Johns, Florida" },
    { "@type": "City", name: "Jacksonville, Florida" },
    { "@type": "State", name: "Florida" },
  ],
  sameAs: ["https://adviserinfo.sec.gov/firm/summary/307078"],
};

export const bryanSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": BRYAN_ID,
  name: "Bryan Klein",
  honorificSuffix: "CFP®",
  jobTitle: "Principal Wealth Advisor",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/bryan-klein.webp`,
  worksFor: { "@id": FIRM_ID },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Texas Tech University" },
    { "@type": "CollegeOrUniversity", name: "Boston University" },
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "CERTIFIED FINANCIAL PLANNER™ certification",
    credentialCategory: "certification",
    recognizedBy: {
      "@type": "Organization",
      name: "Certified Financial Planner Board of Standards, Inc.",
    },
  },
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    image: post.image ?? `${SITE_URL}/opengraph-image.jpg`,
    mainEntityOfPage: `${SITE_URL}/insights/${post.slug}`,
    author: {
      "@type": "Person",
      "@id": BRYAN_ID,
      name: "Bryan Klein",
      url: `${SITE_URL}/about`,
    },
    publisher: { "@type": "Organization", "@id": FIRM_ID, name: SITE_NAME },
  };
}
