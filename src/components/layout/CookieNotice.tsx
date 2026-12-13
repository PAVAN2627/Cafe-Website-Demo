import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const STORAGE_KEY = 'cafe-cookie-ok';

export function CookieNotice() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const timer = setTimeout(() => setShow(true), 1600);
        return () => clearTimeout(timer);
      }
    } catch {
      /* storage unavailable — just don't show */
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-white rounded-2xl shadow-lift border border-beige/60 p-5 mr-0 sm:mr-0"
          role="dialog"
          aria-label="Privacy notice"
        >
          <button
            onClick={dismiss}
            aria-label="Dismiss notice"
            className="absolute top-3 right-3 text-charcoal/40 hover:text-charcoal transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="text-sm text-charcoal/75 leading-relaxed pr-4">
            {t({
              en: 'We use essential cookies only, to keep the site running smoothly. No tracking, no ads.',
              mr: 'आम्ही फक्त आवश्यक कुकीज वापरतो, साइट सहज चालवण्यासाठी. ट्रॅकिंग नाही, जाहिराती नाही.',
              hi: 'हम केवल ज़रूरी कुकीज़ का उपयोग करते हैं, साइट को सुचारू रखने के लिए। कोई ट्रैकिंग नहीं, कोई विज्ञापन नहीं।',
            })}
          </p>
          <button
            onClick={dismiss}
            className="mt-3 text-sm font-medium text-terracotta-500 hover:text-terracotta-600 transition-colors"
          >
            {t({ en: 'Got it', mr: 'ठीक आहे', hi: 'ठीक है' })}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
