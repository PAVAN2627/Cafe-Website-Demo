import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import { content } from '@/data/content';

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-coffee-700"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, -12, 12, 0], y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-cream/10 text-cream"
            >
              <Coffee className="w-8 h-8" strokeWidth={1.6} />
            </motion.div>
            <p className="mt-5 font-display text-2xl text-cream">{content.cafeName}</p>
            <p className="mt-1 text-xs tracking-[0.25em] uppercase text-terracotta-200">
              Brewing fresh…
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
