import { Link } from 'react-router-dom';
import {
  Coffee, MapPin, Phone, Mail, Clock, Instagram, Facebook, Heart,
} from 'lucide-react';
import { content, whatsappUrl, mapDirectionsUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-coffee-700 text-cream/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-cream/10 text-cream">
                <Coffee className="w-5 h-5" strokeWidth={1.8} />
              </span>
              <span className="font-display text-2xl font-semibold text-cream">
                {content.cafeName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              {t(content.tagline)} — Nashik, Maharashtra.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={content.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="grid place-items-center w-10 h-10 rounded-full bg-cream/10 hover:bg-terracotta-500 transition-colors"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
              <a
                href={content.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="grid place-items-center w-10 h-10 rounded-full bg-cream/10 hover:bg-terracotta-500 transition-colors"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-terracotta-200">
              {t({ en: 'Explore', mr: 'एक्सप्लोर', hi: 'एक्सप्लोर' })}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/', en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' },
                { to: '/about', en: 'About Us', mr: 'आमच्याविषयी', hi: 'हमारे बारे में' },
                { to: '/menu', en: 'Menu & Pricing', mr: 'मेनू आणि दर', hi: 'मेन्यू और कीमत' },
                { to: '/gallery', en: 'Gallery', mr: 'गॅलरी', hi: 'गैलरी' },
                { to: '/facilities', en: 'Facilities', mr: 'सुविधा', hi: 'सुविधाएँ' },
                { to: '/contact', en: 'Contact', mr: 'संपर्क', hi: 'संपर्क' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-cream transition-colors">
                    {t(l)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-terracotta-200">
              {t({ en: 'Reach Us', mr: 'आमच्याशी जोडा', hi: 'संपर्क करें' })}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-terracotta-300" />
                <a href={mapDirectionsUrl} target="_blank" rel="noreferrer" className="hover:text-cream transition-colors">
                  {content.address.line1}, {content.address.line2}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 shrink-0 text-terracotta-300" />
                <a href={`tel:${content.phone.replace(/\s/g, '')}`} className="hover:text-cream transition-colors">
                  {content.phone}
                </a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 shrink-0 text-terracotta-300" />
                <a href={`mailto:${content.email}`} className="hover:text-cream transition-colors">
                  {content.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 mt-0.5 shrink-0 text-terracotta-300" />
                <span>
                  {t(content.hours.weekday)}
                  <br />
                  {t(content.hours.weekend)}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-terracotta-200">
              {t({ en: 'Opening Hours', mr: 'वेळ', hi: 'समय' })}
            </h3>
            <div className="mt-4 bg-cream/5 rounded-2xl p-4 text-sm space-y-2">
              <p>{t(content.hours.weekday)}</p>
              <p>{t(content.hours.weekend)}</p>
              <p className="text-terracotta-200 font-medium">{t(content.hours.holiday)}</p>
            </div>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              {t({ en: 'Chat on WhatsApp', mr: 'व्हॉट्सॲवर चॅट', hi: 'व्हाट्सएप पर चैट' })}
            </a>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {year} {content.cafeName}. {t({ en: 'All rights reserved.', mr: 'सर्व हक्क राखीव.', hi: 'सर्वाधिकार सुरक्षित।' })}</p>
          <p className="flex items-center gap-1.5">
            {t({ en: 'Made with', mr: 'प्रेमाने बनवले', hi: 'प्यार से बनाया' })}
            <Heart className="w-3.5 h-3.5 text-terracotta-400" fill="currentColor" />
            {t({ en: 'in Maharashtra', mr: 'महाराष्ट्रात', hi: 'महाराष्ट्र में' })}
          </p>
        </div>
      </div>
    </footer>
  );
}
