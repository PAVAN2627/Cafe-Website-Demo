import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { content, gallery } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { imagery } from '@/data/content';
import type { GalleryImage } from '@/data/content';

const categories: { id: GalleryImage['category'] | 'all'; label: { en: string; mr: string; hi: string } }[] = [
  { id: 'all', label: { en: 'All', mr: 'सर्व', hi: 'सभी' } },
  { id: 'cafe', label: { en: 'Café Interior', mr: 'कॅफे अंतर्गत', hi: 'कैफे अंदरून' } },
  { id: 'exterior', label: { en: 'Exterior', mr: 'बाहेरील', hi: 'बाहर' } },
  { id: 'coffee', label: { en: 'Coffee & Beverages', mr: 'कॉफी आणि पेय', hi: 'कॉफी और पेय' } },
  { id: 'food', label: { en: 'Food & Snacks', mr: 'खाद्य आणि स्नॅक्स', hi: 'खाना और स्नैक्स' } },
  { id: 'desserts', label: { en: 'Desserts', mr: 'मिठाई', hi: 'मिठाई' } },
  { id: 'customers', label: { en: 'Customer Moments', mr: 'ग्राहकांचे क्षण', hi: 'ग्राहकों के पल' } },
];

export default function Gallery() {
  const { t } = useI18n();
  const [cat, setCat] = useState<(typeof categories)[number]['id']>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  usePageMeta(
    `Gallery | ${content.cafeName}`,
    'Take a look inside Café Katta — our interiors, coffee, food, desserts and the people who make every visit special.'
  );

  const images = gallery.filter((g) => cat === 'all' || g.category === cat);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') setLightbox((v) => (v === null ? v : (v + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setLightbox((v) => (v === null ? v : (v - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, images.length]);

  return (
    <div>
      <PageHeader
        eyebrow={t({ en: 'Gallery', mr: 'गॅलरी', hi: 'गैलरी' })}
        title={t({ en: 'Moments From Our Café', mr: 'आमच्या कॅफेतील क्षण', hi: 'हमारे कैफे के पल' })}
        subtitle={t({
          en: 'A glimpse of the space, the food and the faces that make Café Katta feel like home.',
          mr: 'जागा, खाद्य आणि चेहरे जे कॅफे कट्ट्याला घरासारखे वाटते.',
          hi: 'जगह, खाना और चेहरे जो कैफे कट्टा को घर जैसा बनाते हैं।',
        })}
        image={imagery.ambience1}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <Reveal>
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center gap-2 pb-1 sm:pb-0">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`relative shrink-0 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  cat === c.id
                    ? 'text-cream'
                    : 'bg-beige/60 text-charcoal/75 hover:bg-beige'
                }`}
              >
                {cat === c.id && (
                  <motion.span
                    layoutId="activeGalleryTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-coffee-600 -z-10"
                  />
                )}
                {t(c.label)}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-6 sm:mt-10 columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 [&>*]:mb-3 sm:[&>*]:mb-4">
          <AnimatePresence>
            {images.map((img, i) => (
              <motion.button
                layout
                key={img.url}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                onClick={() => setLightbox(i)}
                className="group relative block w-full overflow-hidden rounded-2xl break-inside-avoid"
              >
                <img
                  src={img.url}
                  alt={img.caption.en}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="absolute bottom-3 left-3 right-3 text-left text-sm text-white opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {t(img.caption)}
                </p>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && images[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-coffee-900/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-4 right-4 grid place-items-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
              onClick={() => setLightbox(null)}
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox - 1 + images.length) % images.length);
              }}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((lightbox + 1) % images.length);
              }}
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <motion.figure
              key={images[lightbox].url}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightbox].url}
                alt={images[lightbox].caption.en}
                className="w-full max-h-[80vh] object-contain rounded-2xl"
              />
              <figcaption className="mt-4 text-center text-cream/85 text-sm">
                {t(images[lightbox].caption)}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
