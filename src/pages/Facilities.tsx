import { motion } from 'framer-motion';
import {
  Armchair, Snowflake, Wifi, Baby, Users, Car, Cake, Plug, ShoppingBag, Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { content, facilities, whatsappUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { imagery } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {
  Armchair, Snowflake, Wifi, Baby, Users, Car, Cake, Plug, ShoppingBag, Sparkles,
};

export default function Facilities() {
  const { t } = useI18n();
  usePageMeta(
    `Our Facilities | ${content.cafeName}`,
    'Comfortable seating, free Wi-Fi, air-conditioning, parking and more — everything Café Katta offers for a perfect visit.'
  );

  return (
    <div>
      <PageHeader
        eyebrow={t({ en: 'Our Facilities', mr: 'आमच्या सुविधा', hi: 'हमारी सुविधाएँ' })}
        title={t({ en: 'Everything for a Perfect Visit', mr: 'एक उत्तम भेटीसाठी सर्व काही', hi: 'एक बेहतरीन विज़िट के लिए सब कुछ' })}
        subtitle={t({
          en: 'Thoughtful comforts that make every visit easy — whether you come to work, celebrate or unwind.',
          mr: 'प्रत्येक भेटीसाठी विचारपूर्वक सोय — काम, सण किंवा विश्रांतीसाठी या.',
          hi: 'हर विज़िट को आसान बनाने वाली सोची समझी सुविधाएँ — काम, जश्न या आराम के लिए आइए।',
        })}
        image={imagery.facilitiesHero}
      />

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Amenities', mr: 'सुविधा', hi: 'सुविधाएँ' })}
              title={t({ en: 'Comfort in Every Corner', mr: 'प्रत्येक कोपऱ्यात आराम', hi: 'हर कोने में आराम' })}
            />
          </Reveal>
          <div className="mt-8 sm:mt-10 grid gap-3.5 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f, i) => {
              const Icon = iconMap[f.icon] ?? Sparkles;
              return (
                <Reveal key={f.title.en} delay={Math.min(i * 0.05, 0.25)}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.22 }}
                    className="group h-full bg-white rounded-2xl p-5 sm:p-6 shadow-soft hover:shadow-lift transition-shadow"
                  >
                    <span className="grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-terracotta-50 text-terracotta-500 transition-colors group-hover:bg-terracotta-500 group-hover:text-white">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-3.5 sm:mt-4 font-display text-base sm:text-lg font-semibold text-coffee-600">
                      {t(f.title)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-charcoal/65 leading-relaxed">
                      {t(f.description)}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Celebrations CTA */}
      <section className="pb-12 sm:pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl">
              <img
                src={imagery.ambience3}
                alt="Guests celebrating at Café Katta"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-hero-coffee" />
              <div className="relative px-5 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20 text-center">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white max-w-2xl mx-auto text-balance">
                  {t({
                    en: 'Planning a Birthday or a Small Get-Together?',
                    mr: 'वाढदिवस किंवा छोटी गॅदरींगचे नियोजन करत आहात?',
                    hi: 'जन्मदिन या छोटी जमाघर की योजना बना रहे हैं?',
                  })}
                </h2>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-cream/85 max-w-xl mx-auto">
                  {t({
                    en: 'Message us on WhatsApp and we will reserve our celebration corner for you.',
                    mr: 'व्हॉट्सॲवर आम्हाला मेसेज करा आणि आम्ही तुमच्यासाठी सेलिब्रेशन कॉर्नर राखून ठेवू.',
                    hi: 'हमें व्हाट्सएप पर मैसेज कीजिए और हम आपके लिए सेलिब्रेशन कॉर्नर रख देंगे।',
                  })}
                </p>
                <a
                  href={whatsappUrl(content.reservationMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 sm:mt-8 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white text-sm sm:text-base font-medium px-7 py-3.5 sm:px-8 sm:py-4 rounded-full transition-all active:scale-[0.98]"
                >
                  {t({ en: 'Reserve via WhatsApp', mr: 'व्हॉट्सॲद्वारे आरक्षण', hi: 'व्हाट्सएप से रिज़र्व करें' })}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
