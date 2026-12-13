import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Flame, Award, Leaf, Drumstick } from 'lucide-react';
import { content, menu, whatsappUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { MenuCard } from '@/components/ui/MenuCard';
import { imagery } from '@/data/content';

export default function Menu() {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<string>('all');
  usePageMeta(
    `Menu & Pricing | ${content.cafeName}`,
    'Explore the full Café Katta menu — coffee, chai, snacks, Maharashtrian specialities and desserts with prices in ₹.'
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu
      .filter((c) => activeCat === 'all' || c.id === activeCat)
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (i) =>
            !q ||
            i.name.en.toLowerCase().includes(q) ||
            i.name.mr?.includes(query.trim()) ||
            i.name.hi?.includes(query.trim()) ||
            i.description.en.toLowerCase().includes(q)
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [query, activeCat]);

  const allItems = menu.flatMap((c) => c.items);

  return (
    <div>
      <PageHeader
        eyebrow={t({ en: 'Menu & Pricing', mr: 'मेनू आणि दर', hi: 'मेन्यू और कीमत' })}
        title={t({ en: 'Crafted to Satisfy, Priced to Welcome', mr: 'समाधान देण्यासाठी, सर्वांसाठी किमतीत', hi: 'संतुष्टि के लिए बना, सबके लिए कीमत' })}
        subtitle={t({
          en: 'Everything is made fresh through the day. Prices are in ₹ and inclusive of taxes.',
          mr: 'सर्व पदार्थ दिवसभर ताजे बनवले जातात. किमती ₹ मध्ये आहेत आणि करांसह आहेत.',
          hi: 'सब कुछ दिनभर ताज़ा बनता है। कीमतें ₹ में हैं और कर शामिल हैं।',
        })}
        image={imagery.aboutStory}
      />

      {/* Sticky category bar + search */}
      <div className="sticky top-16 lg:top-20 z-30 bg-cream/95 backdrop-blur-md border-b border-beige/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col sm:flex-row gap-2.5 sm:gap-3 sm:items-center">
          <div className="flex-1 flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 sm:gap-2 pb-0.5 sm:pb-0">
            <button
              onClick={() => setActiveCat('all')}
              className={`relative shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                activeCat === 'all'
                  ? 'text-cream'
                  : 'bg-beige/60 text-charcoal/75 hover:bg-beige'
              }`}
            >
              {activeCat === 'all' && (
                <motion.span
                  layoutId="activeMenuTab"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-coffee-600 -z-10"
                />
              )}
              {t({ en: 'All', mr: 'सर्व', hi: 'सभी' })}
            </button>
            {menu.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCat(c.id)}
                className={`relative shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  activeCat === c.id
                    ? 'text-cream'
                    : 'bg-beige/60 text-charcoal/75 hover:bg-beige'
                }`}
              >
                {activeCat === c.id && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-coffee-600 -z-10"
                  />
                )}
                {t(c.name)}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t({ en: 'Search the menu…', mr: 'मेनूमध्ये शोधा…', hi: 'मेन्यू में खोजें…' })}
              className="w-full bg-white border border-beige rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-400/50 focus:border-terracotta-400"
            />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-charcoal/60">
            <span className="flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-green-700" />
              {t({ en: 'Vegetarian', mr: 'शाकाहारी', hi: 'वेज' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Drumstick className="w-4 h-4 text-red-700" />
              {t({ en: 'Non-Vegetarian', mr: 'मांसाहारी', hi: 'नॉन-वेज' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-terracotta-500" />
              {t({ en: 'Bestseller', mr: 'सर्वाधिक लोकप्रिय', hi: 'बेस्टसेलर' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-600" />
              {t({ en: "Chef's Special", mr: 'शेफची खास', hi: 'शेफ़ की स्पेशल' })}
            </span>
            <span className="ml-auto">
              {allItems.length}+ {t({ en: 'items', mr: 'पदार्थ', hi: 'आइटम' })}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Menu sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {filtered.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-40">
            <Reveal>
              <div className="flex items-end justify-between gap-4 mb-7">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-coffee-600">
                  {t(cat.name)}
                </h2>
                <span className="hidden sm:block flex-1 border-t border-dashed border-beige mb-2" />
                <a
                  href={whatsappUrl(content.menuEnquiryMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-terracotta-500 hover:text-terracotta-600 transition-colors whitespace-nowrap"
                >
                  {t({ en: 'Enquire on WhatsApp →', mr: 'व्हॉट्सॲवर विचारा →', hi: 'व्हाट्सएप पर पूछें →' })}
                </a>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((item, i) => (
                <Reveal key={item.id} delay={Math.min(i * 0.06, 0.3)}>
                  <MenuCard item={item} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-10 h-10 text-beige mx-auto" />
            <p className="mt-4 text-charcoal/60">
              {t({
                en: 'No items match your search. Try a different word.',
                mr: 'तुमच्या शोधाशी जुळणारे काहीही नाही. दुसरा शब्द वापरून पहा.',
                hi: 'आपकी खोज से मेल खाती कोई चीज़ नहीं। दूसरा शब्द आज़माएँ।',
              })}
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>{/* keeps framer-motion tree warm for cards */}</AnimatePresence>
      <motion.div />
    </div>
  );
}
