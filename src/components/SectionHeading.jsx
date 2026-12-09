export default function SectionHeading({ eyebrow, title, dark = false }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p
        className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${
          dark ? "text-accent-light" : "text-accent"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[44px]">
        {title}
      </h2>
    </div>
  );
}
