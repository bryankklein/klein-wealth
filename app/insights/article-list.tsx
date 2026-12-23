"use client";

import Link from "next/link";
import { useState } from "react";

export type Article = {
  id: string;
  title: string;
  href: string;
  date: string;
  isoDate: string;
  excerpt?: string;
};

const INITIAL_COUNT = 3;

// Every article is in the page from the start (so Google sees them all);
// the button only reveals the older ones.
export function ArticleList({ articles }: { articles: Article[] }) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div
        id="article-list"
        className="grid border-b border-gold md:grid-cols-3 md:gap-x-10"
      >
        {articles.map((article, i) => (
          <article
            key={article.id}
            hidden={!showAll && i >= INITIAL_COUNT}
            className="border-t border-gold py-7"
          >
            <time dateTime={article.isoDate} className="text-xs text-accent">
              {article.date}
            </time>
            <h3 className="mt-3 mb-3 font-serif text-[1.6rem] leading-[1.15] tracking-[-0.02em] text-ink lg:text-[1.9rem]">
              <Link
                href={article.href}
                className="transition-colors hover:text-accent"
              >
                {article.title}
              </Link>
            </h3>
            {article.excerpt && (
              <p className="mb-4 text-[15px]">{article.excerpt}</p>
            )}
            <Link
              href={article.href}
              aria-label={`Read article: ${article.title}`}
              className="border-b border-gold pb-1 text-sm font-semibold text-accent"
            >
              Read article
            </Link>
          </article>
        ))}
      </div>
      {articles.length > INITIAL_COUNT && (
        <p className="mt-6 text-right">
          <button
            type="button"
            aria-expanded={showAll}
            aria-controls="article-list"
            onClick={() => setShowAll(!showAll)}
            className="border-b border-gold pb-1 text-sm font-semibold text-accent hover:text-ink"
          >
            {showAll ? "Show fewer articles" : "View all articles"}
          </button>
        </p>
      )}
    </>
  );
}
