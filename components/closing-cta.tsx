import Link from "next/link";

export function ClosingCta() {
  return (
    <section className="bg-navy py-12 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <h2 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-white lg:text-[2.75rem]">
          Let’s talk about your future.
        </h2>
        <Link
          href="/contact"
          className="inline-flex min-h-12 shrink-0 items-center bg-ivory px-6 text-sm font-medium text-navy transition-colors hover:bg-linen"
        >
          Schedule a Conversation
        </Link>
      </div>
    </section>
  );
}
