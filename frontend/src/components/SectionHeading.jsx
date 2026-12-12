export default function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#EBA487] mb-3">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6]">
        {title}{' '}
        {highlight && <span className="gradient-text-sunset">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-[#9E9389] text-sm sm:text-base leading-relaxed">{description}</p>
      )}
    </div>
  );
}
