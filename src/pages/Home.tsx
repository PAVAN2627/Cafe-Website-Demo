import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, MapPin, Star, Quote, Coffee, Leaf, Armchair, Smile,
  IndianRupee, ShieldCheck, Clock, Navigation, Flame, ChevronDown,
} from 'lucide-react';
import { content, copy, imagery, menu, testimonials, whatsappUrl, mapEmbedUrl, mapDirectionsUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { MenuCard } from '@/components/ui/MenuCard';

const whyIcons = [Coffee, Leaf, Armchair, Smile, IndianRupee, ShieldCheck];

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

  const heroPicks = ['cappuccino', 'cold-coffee', 'masala-chai']
    .map((id) => menu.flatMap((c) => c.items).find((i) => i.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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
      <section className="relative isolate flex min-h-[78svh] sm:min-h-[86svh] items-center overflow-hidden bg-[#1B110C]">
        <div className="absolute inset-0">
          <motion.img
            src={imagery.hero}
            alt="Warm café interior with freshly brewed coffee at Café Katta"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1.01 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover object-[58%_center]"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A100B]/92 via-[#24160F]/72 to-[#1A100B]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140C08]/75 via-transparent to-[#140C08]/25" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:gap-12 px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-32">
          <div className="max-w-2xl lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-[#2A1B12]/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-terracotta-200 shadow-soft backdrop-blur-md sm:text-xs"
            >
              <Coffee className="h-3.5 w-3.5 shrink-0 text-terracotta-300" />
              <span>
                {t({
                  en: 'Freshly Brewed Daily • Nashik',
                  mr: 'दररोज ताजी कॉफी • नाशिक',
                  hi: 'रोज़ ताज़ा ब्रू • नासिक',
                })}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 sm:mt-6 max-w-2xl font-display text-[2.15rem] font-semibold leading-[1.1] text-white text-balance sm:text-5xl lg:text-6xl"
            >
              {t(content.tagline)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 sm:mt-5 max-w-xl text-sm leading-relaxed text-amber-50/85 sm:text-base lg:text-lg"
            >
              {t(copy.heroSub)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <Link
                to="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta-500 px-6 py-3.5 text-sm sm:text-base sm:px-8 sm:py-4 font-semibold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-terracotta-600 active:scale-[0.98]"
              >
                <Coffee className="w-4 h-4" />
                {t({ en: 'Explore Our Menu', mr: 'आमचे मेनू पहा', hi: 'हमारा मेन्यू देखें' })}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-100/30 bg-white/10 px-6 py-3.5 text-sm sm:text-base sm:px-8 sm:py-4 font-medium text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-[0.98]"
              >
                <MapPin className="w-4 h-4 text-terracotta-200" />
                {t({ en: 'Visit Our Café', mr: 'आमच्या कॅफेला भेट द्या', hi: 'हमारे कैफे आएं' })}
              </a>
            </motion.div>

            {/* Mobile café hours & vibe strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-amber-100/80 lg:hidden"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                {t({ en: 'Brewing Now', mr: 'आता ताजे तयार', hi: 'अभी ताज़ा बन रहा है' })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-terracotta-200" />
                {t(content.hours.weekday)}
              </span>
            </motion.div>
          </div>

          {/* Desktop Café Espresso Bar Card */}
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="relative hidden lg:col-span-5 lg:block"
          >
            <div className="relative ml-auto max-w-md overflow-hidden rounded-[1.75rem] border border-amber-200/20 bg-[#23150E]/80 p-6 text-white shadow-lift backdrop-blur-xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-terracotta-400/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative grid h-11 w-11 place-items-center rounded-2xl border border-amber-200/20 bg-amber-100/10 text-terracotta-200">
                      <Coffee className="h-5 w-5" />
                      <motion.span
                        animate={{ y: [-2, -7, -2], opacity: [0.3, 0.85, 0.3] }}
                        transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                        className="absolute -top-1.5 h-2 w-2 rounded-full bg-amber-200/60 blur-[2px]"
                      />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-terracotta-200">
                        {t({ en: "Today's Brew Bar", mr: 'आजचे खास पेय', hi: 'आज का ब्रू बार' })}
                      </p>
                      <p className="font-display text-lg font-semibold text-white">
                        {t({ en: 'Freshly Poured', mr: 'ताजे ओतलेले', hi: 'ताज़ा परोसा गया' })}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    {t({ en: 'Open', mr: 'उघडे', hi: 'खुला है' })}
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {heroPicks.map((item) => (
                    <Link
                      key={item.id}
                      to="/menu"
                      className="group/item flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-2.5 transition-all hover:border-amber-200/30 hover:bg-white/10"
                    >
                      <img
                        src={item.image}
                        alt={item.name.en}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover/item:scale-105"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold text-white">
                          {t(item.name)}
                        </p>
                        <p className="truncate text-xs text-amber-100/65">
                          {t(item.description)}
                        </p>
                      </div>
                      <span className="flex items-center gap-1 text-sm font-semibold text-terracotta-200 tabular-nums">
                        {item.badge === 'bestseller' && <Flame className="h-3.5 w-3.5 text-terracotta-300" />}
                        ₹{item.price}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-amber-100/75">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-terracotta-200" />
                    {t(content.hours.weekday)}
                  </span>
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-1 font-semibold text-terracotta-200 hover:text-white transition-colors"
                  >
                    {t({ en: 'Full Menu', mr: 'संपूर्ण मेनू', hi: 'पूरा मेन्यू' })}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>

        {/* Subtle scroll cue */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-amber-100/50"
          aria-hidden="true"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </section>

      {/* ===================== ABOUT PREVIEW ===================== */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
            <Reveal className="relative">
              <img
                src={imagery.aboutPreview}
                alt="Barista pouring coffee at Café Katta"
                loading="lazy"
                className="rounded-2xl sm:rounded-3xl shadow-lift aspect-[16/10] sm:aspect-[4/3] object-cover w-full"
              />
              <div className="absolute bottom-3 right-3 sm:-bottom-5 sm:right-6 bg-coffee-600 text-cream rounded-xl sm:rounded-2xl shadow-lift px-4 py-3 sm:px-5 sm:py-4">
                <p className="font-display text-2xl sm:text-3xl font-bold text-terracotta-200">5+</p>
                <p className="text-[11px] sm:text-xs tracking-wide text-cream/80 mt-0.5">
                  {t({ en: 'Years of warmth & coffee', mr: 'उबदारपणा आणि कॉफीची वर्षे', hi: 'गर्मजोशी और कॉफी के साल' })}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <SectionHeading
                align="left"
                eyebrow={t({ en: 'Our Story', mr: 'आमची गोष्ट', hi: 'हमारी कहानी' })}
                title={t({ en: 'Brewed with love, served like family', mr: 'प्रेमाने बनवले, कुटुंबासारखे सर्व्ह केले', hi: 'प्यार से बना, परिवार की तरह परोसा' })}
              />
              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-charcoal/70 leading-relaxed">{t(copy.aboutPreview)}</p>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm sm:text-base text-terracotta-500 hover:text-terracotta-600 font-medium group"
              >
                {t({ en: 'Know more about us', mr: 'आमच्याविषयी अधिक जाणून घ्या', hi: 'हमारे बारे में और जानें' })}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== POPULAR MENU ===================== */}
      <section className="py-12 sm:py-16 lg:py-24 bg-beige/40">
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
          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.06}>
                <MenuCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-8 sm:mt-10">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 bg-coffee-600 hover:bg-coffee-700 text-white text-sm sm:text-base font-medium px-7 py-3.5 sm:px-8 sm:py-4 rounded-full transition-all active:scale-[0.98]"
            >
              {t({ en: 'View Full Menu', mr: 'संपूर्ण मेनू पहा', hi: 'पूरा मेन्यू देखें' })}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Why Choose Us', mr: 'आम्हालाच का निवडावे', hi: 'हमें क्यों चुनें' })}
              title={t({ en: 'Small Café, Big Heart', mr: 'लहान कॅफे, मोठे हृदय', hi: 'छोटा कैफे, बड़ा दिल' })}
            />
          </Reveal>
          <div className="mt-8 sm:mt-10 grid gap-3.5 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal key={item.en} delay={i * 0.05}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.22 }}
                    className="group flex gap-3.5 sm:gap-4 items-start bg-white rounded-2xl p-4 sm:p-5 shadow-soft hover:shadow-lift transition-shadow h-full"
                  >
                    <span className="grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0 transition-colors group-hover:bg-terracotta-500 group-hover:text-white">
                      <Icon className="w-5 h-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-coffee-600">{t(item)}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-charcoal/65 leading-relaxed">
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
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== AMBIENCE ===================== */}
      <section className="py-12 sm:py-16 lg:py-24 bg-coffee-700 text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-terracotta-200">
                {t({ en: 'Our Ambience', mr: 'आमचे वातावरण', hi: 'हमारा माहौल' })}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold leading-tight text-cream mt-2.5">
                {t({ en: 'A Corner of Calm in the City', mr: 'शहरातील शांत एक कोपरा', hi: 'शहर में सुकून का एक कोना' })}
              </h2>
              <div className="h-1 w-12 rounded-full bg-terracotta-500 mt-4 mx-auto" />
            </div>
          </Reveal>
          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
            {[imagery.ambience1, imagery.ambience2, imagery.ambience3].map((src, i) => (
              <Reveal key={src} delay={i * 0.08}>
                <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl">
                  <img
                    src={src}
                    alt="Café Katta ambience"
                    loading="lazy"
                    className="aspect-[16/10] sm:aspect-[4/3] md:aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/75 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 font-display text-base sm:text-lg text-white">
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
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow={t({ en: 'Guest Love', mr: 'पाहुण्यांचे प्रेम', hi: 'मेहमानों का प्यार' })}
              title={t({ en: 'What Our Guests Say', mr: 'आमचे पाहुणे काय म्हणतात', hi: 'हमारे मेहमान क्या कहते हैं' })}
            />
          </Reveal>
          <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((ts, i) => (
              <Reveal key={ts.name} delay={i * 0.06}>
                <motion.figure
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.22 }}
                  className="h-full bg-white rounded-2xl p-5 shadow-soft hover:shadow-lift transition-shadow flex flex-col"
                >
                  <Quote className="w-6 h-6 text-terracotta-300" />
                  <blockquote className="mt-3 text-xs sm:text-sm text-charcoal/70 leading-relaxed flex-1">
                    {t(ts.quote)}
                  </blockquote>
                  <figcaption className="mt-4 pt-3.5 border-t border-beige/70">
                    <div className="flex gap-0.5 mb-1.5">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${s < ts.rating ? 'text-amber-500' : 'text-beige'}`}
                          fill="currentColor"
                        />
                      ))}
                    </div>
                    <p className="font-medium text-coffee-600 text-sm">{ts.name}</p>
                    <p className="text-xs text-charcoal/50">{ts.location}</p>
                  </figcaption>
                </motion.figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== LOCATION & CONTACT ===================== */}
      <section className="py-12 sm:py-16 lg:py-24 bg-beige/40">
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
          <div className="mt-8 sm:mt-10 grid lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <Reveal>
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-soft p-5 sm:p-8 h-full flex flex-col">
                <div className="space-y-5">
                  <div className="flex gap-3.5 sm:gap-4">
                    <span className="grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-coffee-600">
                        {t({ en: 'Address', mr: 'पत्ता', hi: 'पता' })}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/70 mt-1 leading-relaxed">
                        {content.address.line1}, {content.address.line2}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3.5 sm:gap-4">
                    <span className="grid place-items-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <Clock className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-coffee-600">
                        {t({ en: 'Opening Hours', mr: 'उघडण्याच्या वेळा', hi: 'खुलने का समय' })}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal/70 mt-1 leading-relaxed">
                        {t(content.hours.weekday)}
                        <br />
                        {t(content.hours.weekend)}
                        <br />
                        <span className="text-green-700 font-medium">{t(content.hours.holiday)}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:mt-auto pt-4">
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white text-sm sm:text-base font-medium px-6 py-3 sm:py-3.5 rounded-full transition-all active:scale-[0.98]"
                  >
                    {t({ en: 'WhatsApp Us', mr: 'व्हॉट्सॲवर मेसेज', hi: 'व्हाट्सएप करें' })}
                  </a>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-coffee-600 hover:bg-coffee-700 text-white text-sm sm:text-base font-medium px-6 py-3 sm:py-3.5 rounded-full transition-all active:scale-[0.98]"
                  >
                    <Navigation className="w-4 h-4" />
                    {t({ en: 'Get Directions', mr: 'मार्गदर्शन मिळवा', hi: 'रास्ता देखें' })}
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft h-full min-h-[260px] sm:min-h-[340px]">
                <iframe
                  title="Café Katta location map"
                  src={mapEmbedUrl}
                  className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0"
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
