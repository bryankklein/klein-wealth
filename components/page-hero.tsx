import type { ReactNode } from "react";

// Navy banner at the top of every page except the homepage.
export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <section className="bg-navy py-13 text-ivory lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-7 px-6 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-16 lg:px-8">
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
            {eyebrow}
          </p>
          <h1 className="font-serif text-[clamp(2.75rem,5.4vw,5.5rem)] leading-[1.03] tracking-[-0.03em]">
            {title}
          </h1>
        </div>
        <p className="max-w-md border-l border-gold py-1 pl-5 text-lg leading-relaxed md:pl-8">
          {intro}
        </p>
      </div>
    </section>
  );
}
