import { HeartHandshake, Sparkles, ShieldCheck, Coffee } from 'lucide-react';
import { content, copy, imagery } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export default function About() {
  const { t } = useI18n();
  usePageMeta(
    `About Us | ${content.cafeName} — Our Story, Vision & Hospitality`,
    'The story, vision and hospitality philosophy behind Café Katta — a warm neighbourhood café in Nashik, Maharashtra.'
  );

  const values = [
    {
      icon: Coffee,
      title: { en: 'Our Vision & Mission', mr: 'आमचे ध्येय व धोरण', hi: 'हमारा दृष्टिकोण और मिशन' },
      body: copy.visionMission,
      image: imagery.aboutStory,
    },
    {
      icon: ShieldCheck,
      title: { en: 'Quality & Hygiene', mr: 'गुणवत्ता व स्वच्छता', hi: 'गुणवत्ता और स्वच्छता' },
      body: copy.qualityHygiene,
      image: imagery.ambience2,
    },
    {
      icon: HeartHandshake,
      title: { en: 'Our Hospitality Philosophy', mr: 'आमचे आतिथ्य तत्त्व', hi: 'हमारी आतिथ्य दर्शन' },
      body: copy.hospitality,
      image: imagery.ambience3,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t({ en: 'Our Story', mr: 'आमची गोष्ट', hi: 'हमारी कहानी' })}
        title={t({ en: 'More Than a Café — A Second Home', mr: 'फक्त कॅफे नाही — दुसरे घर', hi: 'सिर्फ कैफे नहीं — दूसरा घर' })}
        subtitle={t({
          en: 'The story of two friends, one rainy afternoon, and a dream to build the warmest café in Maharashtra.',
          mr: 'दोन मित्र, एक पावसाळी दुपार आणि महाराष्ट्रातील सर्वात उबदार कॅफे बनवण्याचे स्वप्न.',
          hi: 'दो दोस्त, एक बरसाती दोपहर, और महाराष्ट्र का सबसे गर्मजोशी भरा कैफे बनाने का सपना।',
        })}
        image={imagery.aboutStory}
      />

      {/* Story */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow={t({ en: 'How It Began', mr: 'सुरुवात कशी झाली', hi: 'शुरुआत कैसे हुई' })}
                title={t({ en: 'Born Over a Cup of Cutting Chai', mr: 'कटिंग चहाच्या कपवर जन्मले', hi: 'कटिंग चाय के कप पर जन्म' })}
              />
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-charcoal/70 leading-relaxed">{t(copy.aboutStory)}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <img
                src={imagery.aboutPreview}
                alt="Coffee being prepared at Café Katta"
                loading="lazy"
                className="rounded-2xl sm:rounded-3xl shadow-lift aspect-[16/10] sm:aspect-[4/3] object-cover w-full"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 sm:py-16 lg:py-24 bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'What Makes Us Special', mr: 'आम्हाला विशेष काय', hi: 'हमें खास क्या बनाता है' })}
              title={t({ en: 'The Values We Brew Every Day', mr: 'आम्ही दररोज तयार करणारी मूल्ये', hi: 'हर दिन जो मूल्य हम बनाते हैं' })}
            />
          </Reveal>
          <div className="mt-10 sm:mt-14 space-y-10 sm:space-y-14">
            {values.map((v, i) => (
              <Reveal key={v.title.en}>
                <div
                  className={`grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-16 items-center ${
                    i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="relative">
                    <img
                      src={v.image}
                      alt={v.title.en}
                      loading="lazy"
                      className="rounded-2xl sm:rounded-3xl shadow-soft aspect-[16/10] sm:aspect-[4/3] object-cover w-full"
                    />
                    <span className="absolute -top-3 left-3 sm:-top-4 sm:-left-4 grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-terracotta-500 text-white shadow-lift">
                      <v.icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.6} />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-coffee-600">
                      {t(v.title)}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-charcoal/70 leading-relaxed">{t(v.body)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal>
              <img
                src={imagery.aboutFounders}
                alt="The founders' story — friends at the café"
                loading="lazy"
                className="rounded-3xl shadow-lift aspect-[4/3] object-cover w-full"
              />
            </Reveal>
            <Reveal delay={0.15}>
              <SectionHeading
                align="left"
                eyebrow={t({ en: 'Meet the Founders', mr: 'संस्थापकांना भेटा', hi: 'संस्थापकों से मिलिए' })}
                title={t({ en: 'The Friends Behind the Counter', mr: 'काउंटरमागील मित्र', hi: 'काउंटर के पीछे के दोस्त' })}
              />
              <p className="mt-6 text-charcoal/70 leading-relaxed">{t(copy.founderNote)}</p>
              <div className="mt-8 flex gap-4">
                <div className="flex-1 bg-white rounded-2xl p-5 shadow-soft text-center">
                  <Sparkles className="w-6 h-6 text-terracotta-500 mx-auto" />
                  <p className="mt-2 font-display font-semibold text-coffee-600">Aarav</p>
                  <p className="text-xs text-charcoal/55 mt-1">
                    {t({ en: 'Co-founder & Head Barista', mr: 'सह-संस्थापक आणि मुख्य बारिस्टा', hi: 'सह-संस्थापक और हेड बैरिस्टा' })}
                  </p>
                </div>
                <div className="flex-1 bg-white rounded-2xl p-5 shadow-soft text-center">
                  <Sparkles className="w-6 h-6 text-terracotta-500 mx-auto" />
                  <p className="mt-2 font-display font-semibold text-coffee-600">Meera</p>
                  <p className="text-xs text-charcoal/55 mt-1">
                    {t({ en: 'Co-founder & Kitchen Lead', mr: 'सह-संस्थापक आणि किचन प्रमुख', hi: 'सह-संस्थापक और किचन प्रमुख' })}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
