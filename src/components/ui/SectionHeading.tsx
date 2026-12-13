import { motion } from 'framer-motion';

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
        <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-500">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold leading-tight text-coffee-600 mt-2.5 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">{subtitle}</p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: align === 'center' ? 0.5 : 0 }}
        className={`h-1 w-12 rounded-full bg-terracotta-500 mt-4 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
