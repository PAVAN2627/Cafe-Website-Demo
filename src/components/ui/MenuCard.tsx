import { motion } from 'framer-motion';
import { Leaf, Flame, Award } from 'lucide-react';
import type { MenuItem } from '@/data/content';
import { useI18n } from '@/lib/i18n';

export function MenuCard({ item }: { item: MenuItem }) {
  const { t } = useI18n();

  return (
    <motion.article
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-lift transition-shadow duration-300 h-full flex flex-col"
    >
      <div className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name.en}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-terracotta-500 text-white text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {item.badge === 'bestseller' ? (
              <>
                <Flame className="w-3 h-3" /> {t({ en: 'Bestseller', mr: 'सर्वाधिक लोकप्रिय', hi: 'बेस्टसेलर' })}
              </>
            ) : (
              <>
                <Award className="w-3 h-3" /> {t({ en: "Chef's Special", mr: 'शेफची खास', hi: 'शेफ़ की स्पेशल' })}
              </>
            )}
          </span>
        )}
        <span
          className={`absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium px-2.5 py-0.5 sm:py-1 rounded-full ${
            item.veg ? 'bg-green-700/90 text-white' : 'bg-red-700/90 text-white'
          }`}
        >
          <Leaf className="w-3 h-3" />
          {item.veg
            ? t({ en: 'Veg', mr: 'शाकाहारी', hi: 'वेज' })
            : t({ en: 'Non-Veg', mr: 'मांसाहारी', hi: 'नॉन-वेज' })}
        </span>
      </div>
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base sm:text-lg font-semibold text-coffee-600 leading-snug">
            {t(item.name)}
          </h3>
          <span className="font-display text-base sm:text-lg font-bold text-terracotta-500 whitespace-nowrap tabular-nums">
            ₹{item.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs sm:text-sm text-charcoal/65 leading-relaxed line-clamp-2">
          {t(item.description)}
        </p>
      </div>
    </motion.article>
  );
}
