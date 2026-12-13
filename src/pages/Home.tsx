import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, MapPin, Star, Quote, ChefHat, Leaf, Armchair, Smile,
  IndianRupee, ShieldCheck, Clock, Navigation,
} from 'lucide-react';
import { content, copy, imagery, menu, testimonials, whatsappUrl, mapEmbedUrl, mapDirectionsUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { MenuCard } from '@/components/ui/MenuCard';

const whyIcons = [ChefHat, Leaf, Armchair, Smile, IndianRupee, ShieldCheck];

export default function Home() {
  const { t } = useI18n();
  usePageMeta(
    `${content.cafeName} | Premium Café in Nashik, Maharashtra`,
    'Freshly brewed coffee, Maharashtrian specials, snacks and desserts at honest prices. Visit us in Nashik or order on WhatsApp.'
  );

  const popular = menu
    .flatMap((c) => c.items)
    .filter((i) => i.badge)
    .slice(0, 6);

  const whyItems = [
    { en: 'Freshly Prepared Food', mr: 'ताजे बनवलेले पदार्थ', hi: 'ताज़ा तैयार खाना' },
    { en: 'Premium Quality Ingredients', mr: 'प्रीमियम दर्जाचे साहित्य', hi: 'प्रीमियम गुणवत्ता सामग्री' },
    { en: 'Comfortable Seating', mr: 'आरामशीर बैठक', hi: 'आरामदायक बैठक' },
    { en: 'Friendly Service', mr: 'मैत्रीपूर्ण सेवा', hi: 'मित्रवत सेवा' },
    { en: 'Affordable Pricing', mr: 'परवडणाऱ्या किमती', hi: 'किफायती कीमत' },
    { en: 'Hygienic Environment', mr: 'स्वच्छ वातावरण', hi: 'स्वच्छ वातावरण' },
  ];

  return (
    <div>
      {/* ===================== HERO ===================== */}
      <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-coffee-900">
        <div className="absolute inset-0">
          <img
            src={imagery.hero}
            alt=""
            className="h-full w-full scale-[1.03] object-cover object-[55%_center]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08130D]/95 via-[#0B1C12]/75 to-[#0B1C12]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08130D]/55 via-transparent to-[#08130D]/15" />
        </div>
        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-36">
          <div className="max-w-3xl lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-terracotta-200 shadow-soft backdrop-blur-md sm:text-xs"
            >
              <MapPin className="h-3.5 w-3.5" />
              {content.cafeName} <span className="text-white/50">/</span> Nashik, Maharashtra
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-7 max-w-3xl font-display text-5xl font-semibold leading-[1.04] text-white text-balance sm:text-6xl lg:text-7xl"
            >
              {t(content.tagline)}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-cream/85 sm:text-lg"
            >
              {t(copy.heroSub)}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-9 flex flex-col gap-4 sm:flex-row"
            >
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-8 py-4 font-semibold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-terracotta-600"
              >
                {t({ en: 'Explore Our Menu', mr: 'आमचे मेनू पहा', hi: 'हमारा मेन्यू देखें' })}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-8 py-4 font-medium text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <MapPin className="w-4 h-4" />
                {t({ en: 'Visit Our Café', mr: 'आमच्या कॅफेला भेट द्या', hi: 'हमारे कैफे आएं' })}
              </a>
            </motion.div>
          </div>
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <div className="relative ml-auto max-w-sm overflow-hidden rounded-[2rem] border border-white/20 bg-[#12251B]/65 p-8 text-white shadow-lift backdrop-blur-xl">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-terracotta-400/20 blur-3xl" />
              <div className="relative">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-terracotta-200">
                  <ChefHat className="h-7 w-7" />
                </span>
                <p className="mt-8 text-[11px] font-semibold tracking-[0.2em] text-terracotta-200">
                  {t({
                    en: 'A LITTLE SOMETHING FOR EVERY MOOD',
                    mr: 'प्रत्येक मूडसाठी काही खास',
                    hi: 'हर मूड के लिए कुछ खास',
                  })}
                </p>
                <h2 className="mt-3 font-display text-3xl leading-tight">
                  {t({
                    en: 'Coffee, chai & comfort food.',
                    mr: 'कॉफी, चहा आणि घरगुती चव.',
                    hi: 'कॉफी, चाय और सुकून भरा खाना।',
                  })}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  {t({
                    en: 'Freshly made favourites, served with the warmth of a neighbourhood café.',
                    mr: 'ताजे बनवलेले आवडते पदार्थ, आपल्या परिसरातील कॅफेच्या आपुलकीने.',
                    hi: 'ताज़ा बने पसंदीदा पकवान, पड़ोस के कैफ़े की गर्मजोशी के साथ।',
                  })}
                </p>
                <div className="mt-7 flex items-center gap-3 border-t border-white/15 pt-5 text-sm text-white/80">
                  <span className="h-2 w-2 rounded-full bg-terracotta-300 shadow-[0_0_14px_rgba(249,190,92,0.8)]" />
                  {t({
                    en: 'Made fresh. Shared with love.',
                    mr: 'ताजे बनवलेले. प्रेमाने दिलेले.',
                    hi: 'ताज़ा बनाया, प्यार से परोसा।',
                  })}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* ===================== ABOUT PREVIEW ===================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <Reveal className="relative">
              <img
                src={imagery.aboutPreview}
                alt="Barista pouring coffee at Café Katta"
                loading="lazy"
                className="rounded-3xl shadow-lift aspect-[4/3] object-cover w-full"
              />
              <div className="absolute -bottom-6 -right-2 sm:right-6 bg-coffee-600 text-cream rounded-2xl shadow-lift px-6 py-5 hidden sm:block">
                <p className="font-display text-3xl font-bold text-terracotta-200">5+</p>
                <p className="text-xs tracking-wide text-cream/75 mt-1">
                  {t({ en: 'Years of warmth & coffee', mr: 'उबदारपणा आणि कॉफीची वर्षे', hi: 'गर्मजोशी और कॉफी के साल' })}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <SectionHeading
                align="left"
                eyebrow={t({ en: 'Our Story', mr: 'आमची गोष्ट', hi: 'हमारी कहानी' })}
                title={t({ en: 'Brewed with love, served like family', mr: 'प्रेमाने बनवले, कुटुंबासारखे सर्व्ह केले', hi: 'प्यार से बना, परिवार की तरह परोसा' })}
              />
              <p className="mt-6 text-charcoal/70 leading-relaxed">{t(copy.aboutPreview)}</p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-terracotta-500 hover:text-terracotta-600 font-medium group"
              >
                {t({ en: 'Know more about us', mr: 'आमच्याविषयी अधिक जाणून घ्या', hi: 'हमारे बारे में और जानें' })}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== POPULAR MENU ===================== */}
      <section className="py-20 lg:py-28 bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Crowd Favourites', mr: 'सर्वांचे आवडते', hi: 'सबके पसंदीदा' })}
              title={t({ en: 'Popular on Every Table', mr: 'प्रत्येक टेबलवर लोकप्रिय', hi: 'हर टेबल पर लोकप्रिय' })}
              subtitle={t({
                en: 'The dishes and brews our guests keep coming back for — freshly made, honestly priced.',
                mr: 'पदार्थ आणि पेय जे आमचे पाहुणे पुन्हा पुन्हा मागतात — ताजे आणि प्रामाणिक किमतीत.',
                hi: 'वे पकवान और पेय जिन्हें हमारे मेहमान बार-बार वापस आते हैं — ताज़ा और ईमानदार कीमत पर।',
              })}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-coffee-600 hover:bg-coffee-700 text-white font-medium px-8 py-4 rounded-full transition-colors"
            >
              {t({ en: 'View Full Menu', mr: 'संपूर्ण मेनू पहा', hi: 'पूरा मेन्यू देखें' })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Why Choose Us', mr: 'आम्हालाच का निवडावे', hi: 'हमें क्यों चुनें' })}
              title={t({ en: 'Small Café, Big Heart', mr: 'लहान कॅफे, मोठे हृदय', hi: 'छोटा कैफे, बड़ा दिल' })}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal key={item.en} delay={i * 0.06}>
                  <div className="flex gap-4 items-start bg-white rounded-2xl p-6 shadow-soft hover:shadow-lift transition-shadow h-full">
                    <span className="grid place-items-center w-12 h-12 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <Icon className="w-6 h-6" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">{t(item)}</h3>
                      <p className="mt-1.5 text-sm text-charcoal/60 leading-relaxed">
                        {t({
                          en: [
                            'Every dish is made to order — nothing sits, nothing is reheated.',
                            'We choose every ingredient like we cook for our own family.',
                            'Sink into cosy corners made for long, easy conversations.',
                            'A warm namaste and a remembered order, every visit.',
                            'Premium café comfort at prices that welcome everyone.',
                            'Strict daily sanitisation and spotless kitchen practices.',
                          ][i],
                          mr: [
                            'प्रत्येक पदार्थ ऑर्डरनंतर बनवला जातो — काहीही तासून ठेवले जात नाही.',
                            'आम्ही आपल्या कुटुंबासाठी स्वयंपाक करतो तसेच साहित्य निवडतो.',
                            'उशीरवाड गप्पांसाठी आरामशीर कोपरे.',
                            'उबदार नमस्कार आणि लक्षात ठेवलेला ऑर्डर, प्रत्येक भेटीत.',
                            'सर्वांच्या पोहोचणीत किमतीत प्रीमियम कॅफे अनुभव.',
                            'रोजची कठोर स्वच्छता आणि नितांत स्वच्छ किचन.',
                          ][i],
                          hi: [
                            'हर डिश ऑर्डर पर बनती है — कुछ भी पड़ा रहता नहीं।',
                            'हम हर सामग्री वैसे चुनते हैं जैसे अपने परिवार के लिए पकाते हैं।',
                            'लंबी बातों के लिए आरामदायक कोने।',
                            'गर्म नमस्ते और याद रखा गया ऑर्डर, हर विज़िट पर।',
                            'सबकी पहुंच की कीमत में प्रीमियम कैफे अनुभव।',
                            'रोज़ की सख्त सफाई और बेदाग रसोई।',
                          ][i],
                        })}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== AMBIENCE ===================== */}
      <section className="py-20 lg:py-28 bg-coffee-700 text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-200">
                {t({ en: 'Our Ambience', mr: 'आमचे वातावरण', hi: 'हमारा माहौल' })}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-cream mt-3">
                {t({ en: 'A Corner of Calm in the City', mr: 'शहरातील शांत एक कोपरा', hi: 'शहर में सुकून का एक कोना' })}
              </h2>
              <div className="h-1 w-14 rounded-full bg-terracotta-500 mt-5 mx-auto" />
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[imagery.ambience1, imagery.ambience2, imagery.ambience3].map((src, i) => (
              <Reveal key={src} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-3xl">
                  <img
                    src={src}
                    alt="Café Katta ambience"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/70 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 font-display text-lg text-white">
                    {t(
                      [
                        { en: 'Art that tells our story', mr: 'आमची गोष्ट सांगणारे चित्र', hi: 'हमारी कहानी कहती कला' },
                        { en: 'Corners made for conversations', mr: 'गप्पांसाठी खास कोपरे', hi: 'बातचीत के लिए खास कोने' },
                        { en: 'Evenings that linger longer', mr: 'लांब थांबणाऱ्या संध्याकाळ', hi: 'लंबी ठहरने वाली शामें' },
                      ][i]
                    )}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Guest Love', mr: 'पाहुण्यांचे प्रेम', hi: 'मेहमानों का प्यार' })}
              title={t({ en: 'What Our Guests Say', mr: 'आमचे पाहुणे काय म्हणतात', hi: 'हमारे मेहमान क्या कहते हैं' })}
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((ts, i) => (
              <Reveal key={ts.name} delay={i * 0.08}>
                <figure className="h-full bg-white rounded-2xl p-6 shadow-soft hover:shadow-lift transition-shadow flex flex-col">
                  <Quote className="w-7 h-7 text-terracotta-300" />
                  <blockquote className="mt-4 text-sm text-charcoal/70 leading-relaxed flex-1">
                    {t(ts.quote)}
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-beige/70">
                    <div className="flex gap-0.5 mb-2">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${s < ts.rating ? 'text-amber-500' : 'text-beige'}`}
                          fill="currentColor"
                        />
                      ))}
                    </div>
                    <p className="font-medium text-coffee-600 text-sm">{ts.name}</p>
                    <p className="text-xs text-charcoal/50">{ts.location}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== LOCATION & CONTACT ===================== */}
      <section className="py-20 lg:py-28 bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Find Us', mr: 'आम्हाला शोधा', hi: 'हमें ढूंढें' })}
              title={t({ en: 'Come, Say Hello', mr: 'या, नमस्कार म्हणा', hi: 'आइए, नमस्ते कहिए' })}
              subtitle={t({
                en: 'We are easy to reach and even easier to stay a while. Drop by, call ahead, or message us on WhatsApp.',
                mr: 'आमच्या येथे पोहोचणे सोपे आहे आणि थांबणे अधिक सोपे. भेट द्या, कॉल करा, किंवा व्हॉट्सॲवर मेसेज करा.',
                hi: 'हम तक पहुंचना आसान है और ठहरना उससे भी आसान। आइए, कॉल कीजिए, या व्हाट्सएप पर मैसेज कीजिए।',
              })}
            />
          </Reveal>
          <div className="mt-12 grid lg:grid-cols-2 gap-8 items-stretch">
            <Reveal>
              <div className="bg-white rounded-3xl shadow-soft p-8 h-full flex flex-col">
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">
                        {t({ en: 'Address', mr: 'पत्ता', hi: 'पता' })}
                      </h3>
                      <p className="text-sm text-charcoal/70 mt-1 leading-relaxed">
                        {content.address.line1}, {content.address.line2}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <Clock className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">
                        {t({ en: 'Opening Hours', mr: 'उघडण्याच्या वेळा', hi: 'खुलने का समय' })}
                      </h3>
                      <p className="text-sm text-charcoal/70 mt-1 leading-relaxed">
                        {t(content.hours.weekday)}
                        <br />
                        {t(content.hours.weekend)}
                        <br />
                        <span className="text-green-700 font-medium">{t(content.hours.holiday)}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-3 mt-auto">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    {t({ en: 'WhatsApp Us', mr: 'व्हॉट्सॲवर मेसेज', hi: 'व्हाट्सएप करें' })}
                  </a>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-coffee-600 hover:bg-coffee-700 text-white font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    {t({ en: 'Get Directions', mr: 'मार्गदर्शन मिळवा', hi: 'रास्ता देखें' })}
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="rounded-3xl overflow-hidden shadow-soft h-full min-h-[360px]">
                <iframe
                  title="Café Katta location map"
                  src={mapEmbedUrl}
                  className="w-full h-full min-h-[360px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
