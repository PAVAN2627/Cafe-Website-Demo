import { useState, type FormEvent } from 'react';
import {
  MapPin, Phone, Mail, Clock, Send, Navigation, CheckCircle,
} from 'lucide-react';
import { content, mapEmbedUrl, mapDirectionsUrl, whatsappUrl } from '@/data/content';
import { useI18n } from '@/lib/i18n';
import { usePageMeta } from '@/lib/usePageMeta';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { imagery } from '@/data/content';

type Status = 'idle' | 'sending' | 'sent';

export default function Contact() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  usePageMeta(
    `Contact & Location | ${content.cafeName}`,
    `Visit Café Katta at ${content.address.line2}. Call, WhatsApp or send us a message — we would love to hear from you.`
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    if (!name || !phone || !message) {
      setError(
        t({ en: 'Please fill in your name, phone and message.', mr: 'कृपया तुमचे नाव, फोन आणि मेसेज भरा.', hi: 'कृपया अपना नाम, फ़ोन और संदेश भरें।' })
      );
      return;
    }
    if (!/^[0-9+\- ]{8,15}$/.test(phone)) {
      setError(
        t({ en: 'Please enter a valid phone number.', mr: 'कृपया वैध फोन नंबर टाका.', hi: 'कृपया मान्य फ़ोन नंबर दर्ज करें।' })
      );
      return;
    }

    setStatus('sending');
    // Compose a WhatsApp message with the enquiry so it reaches the café instantly
    const text = `Hello! I'm ${name} (${phone}). ${message}`;
    window.open(whatsappUrl(text), '_blank');
    setStatus('sent');
    form.reset();
  };

  const labels = {
    name: { en: 'Your Name', mr: 'तुमचे नाव', hi: 'आपका नाम' },
    phone: { en: 'Phone Number', mr: 'फोन नंबर', hi: 'फ़ोन नंबर' },
    email: { en: 'Email (optional)', mr: 'ईमेल (ऐच्छिक)', hi: 'ईमेल (वैकल्पिक)' },
    message: { en: 'Your Message', mr: 'तुमचा मेसेज', hi: 'आपका संदेश' },
    send: { en: 'Send via WhatsApp', mr: 'व्हॉट्सॲद्वारे पाठवा', hi: 'व्हाट्सएप से भेजें' },
    sending: { en: 'Opening WhatsApp…', mr: 'व्हॉट्सॲ उघडत आहे…', hi: 'व्हाट्सएप खोल रहा है…' },
    sent: {
      en: 'Thank you! WhatsApp should have opened with your message — just press send there.',
      mr: 'धन्यवाद! व्हॉट्सॲ तुमच्या मेसेजसह उघडला असावा — तिथे फक्त पाठवा दाबा.',
      hi: 'धन्यवाद! व्हाट्सएप आपके संदेश के साथ खुल गया होगा — वहाँ बस भेजें दबाएँ।',
    },
  };

  const inputCls =
    'w-full bg-white border border-beige rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-400/50 focus:border-terracotta-400 transition';

  return (
    <div>
      <PageHeader
        eyebrow={t({ en: 'Contact & Location', mr: 'संपर्क आणि स्थान', hi: 'संपर्क और स्थान' })}
        title={t({ en: 'We Would Love to Host You', mr: 'आम्हाला तुमचे स्वागत करायचे आहे', hi: 'हमें आपकी मेज़बानी करनी है' })}
        image={imagery.contactHero}
      />

      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* WhatsApp CTA */}
          <Reveal>
            <div className="bg-gradient-to-r from-[#128C7E] to-[#25D366] rounded-2xl sm:rounded-3xl px-5 py-8 sm:px-12 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 text-white">
              <div className="text-center sm:text-left">
                <h2 className="font-display text-xl sm:text-3xl font-semibold">
                  {t({ en: 'Fastest Way to Reach Us? WhatsApp.', mr: 'आमच्यापर्यंत पोहोचण्याचा सर्वात जलद मार्ग? व्हॉट्सॲ.', hi: 'हम तक पहुंचने का सबसे तेज़ तरीका? व्हाट्सएप।' })}
                </h2>
                <p className="mt-2 text-white/85 text-sm sm:text-base">
                  {t({ en: 'Ask about the menu, book a table or just say hi — we reply quickly.', mr: 'मेनूबद्दल विचारा, टेबल बुक करा किंवा फक्त नमस्कार म्हणा — आम्ही लवकर उत्तर देतो.', hi: 'मेन्यू के बारे में पूछें, टेबल बुक करें या बस नमस्ते कहें — हम जल्दी जवाब देते हैं।' })}
                </p>
              </div>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-white text-[#128C7E] font-semibold px-8 py-4 rounded-full shadow-lift hover:scale-[1.03] transition-transform"
              >
                {t({ en: 'Chat on WhatsApp', mr: 'व्हॉट्सॲवर चॅट', hi: 'व्हाट्सएप पर चैट' })}
              </a>
            </div>
          </Reveal>

          <div className="mt-8 sm:mt-12 grid lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Info + map */}
            <Reveal>
              <div className="bg-white rounded-2xl sm:rounded-3xl shadow-soft p-5 sm:p-8 h-full">
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">
                        {t({ en: 'Address', mr: 'पत्ता', hi: 'पता' })}
                      </h3>
                      <p className="text-sm text-charcoal/70 mt-1 leading-relaxed">
                        {content.cafeName}, {content.address.line1},<br />
                        {content.address.line2}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">
                        {t({ en: 'Phone & WhatsApp', mr: 'फोन आणि व्हॉट्सॲ', hi: 'फ़ोन और व्हाट्सएप' })}
                      </h3>
                      <a
                        href={`tel:${content.phone.replace(/\s/g, '')}`}
                        className="text-sm text-charcoal/70 hover:text-terracotta-500 transition-colors"
                      >
                        {content.phone}
                      </a>
                      <p className="text-xs text-charcoal/50 mt-0.5">
                        +91 (WhatsApp available)
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid place-items-center w-11 h-11 rounded-xl bg-terracotta-50 text-terracotta-500 shrink-0">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-coffee-600">
                        {t({ en: 'Email', mr: 'ईमेल', hi: 'ईमेल' })}
                      </h3>
                      <a
                        href={`mailto:${content.email}`}
                        className="text-sm text-charcoal/70 hover:text-terracotta-500 transition-colors"
                      >
                        {content.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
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
                  </li>
                </ul>
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-terracotta-500 hover:text-terracotta-600 font-medium text-sm"
                >
                  <Navigation className="w-4 h-4" />
                  {t({ en: 'Get directions on Google Maps', mr: 'गूगल मॅप्सवर मार्ग मिळवा', hi: 'गूगल मैप्स पर रास्ता देखें' })}
                </a>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.12}>
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl sm:rounded-3xl shadow-soft p-5 sm:p-8 h-full">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-coffee-600">
                  {t({ en: 'Send Us a Message', mr: 'आम्हाला मेसेज पाठवा', hi: 'हमें संदेश भेजें' })}
                </h2>
                <p className="mt-2 text-sm text-charcoal/60">
                  {t({
                    en: 'Fill the form and it opens in WhatsApp, ready to send — no lost messages.',
                    mr: 'फॉर्म भरा आणि तो व्हॉट्सॲमध्ये पाठवण्यास तयार उघडतो — मेसेज हरवत नाही.',
                    hi: 'फॉर्म भरें और वह व्हाट्सएप में भेजने के लिए तैयार खुलता है — कोई संदेश खोता नहीं।',
                  })}
                </p>
                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-charcoal/70 mb-1.5">
                      {t(labels.name)}
                    </label>
                    <input id="name" name="name" type="text" required className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-charcoal/70 mb-1.5">
                      {t(labels.phone)}
                    </label>
                    <input id="phone" name="phone" type="tel" placeholder="+91" required className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-charcoal/70 mb-1.5">
                      {t(labels.email)}
                    </label>
                    <input id="email" name="email" type="email" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-charcoal/70 mb-1.5">
                      {t(labels.message)}
                    </label>
                    <textarea id="message" name="message" rows={4} required className={inputCls} />
                  </div>
                </div>
                {error && (
                  <p className="mt-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}
                {status === 'sent' && (
                  <p className="mt-4 text-sm text-green-800 bg-green-50 border border-green-100 rounded-xl px-4 py-3 flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    {t(labels.sent)}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-terracotta-500 hover:bg-terracotta-600 disabled:opacity-60 text-white font-medium px-6 py-3.5 rounded-full transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {status === 'sending' ? t(labels.sending) : t(labels.send)}
                </button>
              </form>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.1}>
            <div className="mt-8 sm:mt-12 rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft">
              <iframe
                title="Café Katta location map"
                src={mapEmbedUrl}
                className="w-full h-[280px] sm:h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
