interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <span className="text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-500">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-coffee-600 mt-3 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-charcoal/70 leading-relaxed">{subtitle}</p>
      )}
      <div
        className={`h-1 w-14 rounded-full bg-terracotta-500 mt-5 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
