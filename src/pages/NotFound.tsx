import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Coffee, Home, ArrowRight } from 'lucide-react';
import { content } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';

export default function NotFound() {
  const { t } = useI18n();
  usePageMeta(
    `Page Not Found | ${content.cafeName}`,
    'The page you are looking for does not exist. Head back to the café.'
  );

  return (
    <div className="min-h-[80vh] grid place-items-center bg-coffee-700 px-4">
      <div className="text-center py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-cream/10 text-cream">
            <Coffee className="w-10 h-10" strokeWidth={1.5} />
          </span>
          <p className="mt-8 font-display text-7xl sm:text-8xl font-bold text-terracotta-200">404</p>
          <h1 className="mt-4 font-display text-2xl sm:text-3xl text-cream">
            {t({ en: 'This table is empty.', mr: 'हा टेबल रिकामा आहे.', hi: 'यह टेबल खाली है।' })}
          </h1>
          <p className="mt-3 text-cream/70 max-w-md mx-auto">
            {t({
              en: 'The page you are looking for is not on our menu. Let us pour you something else.',
              mr: 'तुम्ही शोधत असलेले पृष्ठ आमच्या मेनूमध्ये नाही. दुसरे काहीतरी देऊ करू.',
              hi: 'आप जो पेज खोज रहे हैं वह हमारे मेन्यू में नहीं है। कुछ और पेश करें।',
            })}
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium px-8 py-4 rounded-full transition-colors"
          >
            <Home className="w-4 h-4" />
            {t({ en: 'Back to the Café', mr: 'कॅफेकडे परत', hi: 'कैफे वापस' })}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
