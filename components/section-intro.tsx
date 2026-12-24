// Eyebrow, heading and one-line intro that open most page sections.
export function SectionIntro({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="mb-9 grid gap-4 md:grid-cols-[1fr_0.9fr] md:items-end md:gap-11">
      <div>
        <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-accent uppercase">
          {eyebrow}
        </p>
        <h2 className="font-serif text-[2rem] leading-[1.1] tracking-[-0.03em] text-ink lg:text-[2.75rem]">
          {title}
        </h2>
      </div>
      <p className="max-w-lg text-[17px] leading-relaxed">{intro}</p>
    </div>
  );
}
