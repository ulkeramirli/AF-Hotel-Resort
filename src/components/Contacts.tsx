'use client';
import { useState, FormEvent } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSettings } from '@/contexts/SettingsContext';
import { createReview } from '@/services/api';
import { Loader2, ExternalLink } from 'lucide-react';
import dynamic from 'next/dynamic';
import ScrollReveal from './ScrollReveal';
import TextReveal from './TextReveal';
import SnowCap from './SnowCap';
import { motion } from 'framer-motion';

const ReCAPTCHA = dynamic(() => import('react-google-recaptcha'), { ssr: false });

export default function Contacts() {
  const { language } = useLanguage();
  const currentLang = language;
  const { settings } = useSettings();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [fullName, setFullName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [message, setMessage] = useState('');
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!captchaValue && process.env.NODE_ENV === 'production') {
      setError('Zəhmət olmasa robot olmadığınızı təsdiqləyin');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await createReview({ fullName, emailOrPhone, message });
      if (res.success) {
        setSent(true);
      } else {
        setError(res.message || 'Xəta baş verdi');
      }
    } catch {
      setError('Şəbəkə xətası. Zəhmət olmasa yenidən cəhd edin.');
    } finally {
      setLoading(false);
    }
  };

  const content = {
    tag: { az: 'QONAQ RƏYLƏRİ VƏ XƏRİTƏ', en: 'GUEST REVIEWS & MAP', ru: 'ОТЗЫВЫ ГОСТЕЙ И КАРТА' }[currentLang],
    title: { az: 'FİKİRLƏRİNİZ BİZİM ÜÇÜN ÖNƏMLİDİR.', en: 'YOUR FEEDBACK MATTERS.', ru: 'ВАШЕ МНЕНИЕ ВАЖНО ДЛЯ НАС.' }[currentLang],
    loc: { az: 'Əsas Ünvan', en: 'Main Location', ru: 'Главный Адрес' }[currentLang],
    address: { az: 'Novxanı çimərlik yolu, Bakı, Azərbaycan', en: 'Novkhani Beach Road, Baku, Azerbaijan', ru: 'Новханинское пляжное шоссе, Баку, Азербайджан' }[currentLang],
    reception: { az: 'Qəbul Şöbəsi', en: 'Reception Desks', ru: 'Ресепшн' }[currentLang],
    labelName: { az: 'Adınız və Soyadınız', en: 'Full Name', ru: 'Имя и Фамилия' }[currentLang],
    placeholderName: { az: 'Ad Soyad', en: 'First Last Name', ru: 'Имя Фамилия' }[currentLang],
    labelPhone: { az: 'Telefon Nömrəniz və ya Email', en: 'Phone or Email', ru: 'Телефон или Email' }[currentLang],
    labelMsg: { az: 'Təəssüratınız, rəyiniz və ya təklifiniz (müsbət və ya mənfi)', en: 'Your review, feedback, or suggestion', ru: 'Ваш отзыв, впечатление или замечание' }[currentLang],
    placeholderMsg: { 
      az: 'Bura həm xoş sözlərinizi, həm də təkmilləşdirməyimizi istədiyiniz məqamları yaza bilərsiniz...', 
      en: 'Feel free to share both your positive highlights and areas where we can improve...', 
      ru: 'Вы можете написать как приятные слова, так и моменты, которые нам стоит улучшить...' 
    }[currentLang],
    btn: { az: 'Rəyi Göndər', en: 'Submit Review', ru: 'Оставить Отзыв' }[currentLang],
    thanks: { az: 'RƏYİNİZ ÜÇÜN TƏŞƏKKÜR EDİRİK!', en: 'THANK YOU FOR YOUR FEEDBACK!', ru: 'СПАСИБО ЗА ВАШ ОТЗЫВ!' }[currentLang],
    success: { 
      az: 'Hər bir rəy bizim üçün dəyərlidir. Xidmət keyfiyyətini artırmaq üçün qeydləriniz mütləq nəzərə alınacaq.', 
      en: 'Every review helps us grow. Your notes will be carefully reviewed by our management team to enhance our services.', 
      ru: 'Каждое мнение помогает нам стать лучше. Ваш отзыв будет передан руководством для повышения качества сервиса.' 
    }[currentLang],
    robot: { az: 'Mən robot deyiləm', en: 'I am not a robot', ru: 'Я не робот' }[currentLang],
    openMap: { az: 'Xəritədə aç', en: 'Open in Maps', ru: 'Открыть на карте' }[currentLang]
  };

  return (
    <section id="contacts" className="py-20 lg:py-24 bg-[#f4f1eb] text-stone-800 border-t border-stone-200/40 scroll-mt-20 select-none relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start relative z-10">
        
        {/* forma otzivov (sleva) */}
        <div className="lg:col-span-5 w-full order-2 lg:order-1 lg:sticky lg:top-28" style={{ perspective: 1200 }}>
          <motion.div
            initial={{ opacity: 0, x: -36, rotateY: 10, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="will-change-transform"
          >
          {sent ? (
            <div className="bg-[#fdfbf7] rounded-2xl p-10 text-center border border-stone-200/80 shadow-md space-y-4 animate-fade-in">
              <div className="w-12 h-12 bg-white text-[#00b5d5] rounded-full flex items-center justify-center mx-auto text-lg shadow-sm border border-stone-100">✓</div>
              <span className="text-stone-900 font-serif text-lg font-light block">{content.thanks}</span>
              <p className="text-xs text-stone-500 max-w-xs font-light leading-relaxed mx-auto">{content.success}</p>
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-6 bg-[#fdfbf7] backdrop-blur-md border border-white rounded-2xl p-6 md:p-8 shadow-xl shadow-stone-300/20">
              <div className="space-y-5">
                
                <div className="space-y-1 text-left relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-[#1e325c] font-bold transition-colors group-focus-within:text-[#00b5d5]">{content.labelName}</label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder={content.placeholderName}
                    className="w-full bg-transparent border-b border-stone-200 text-stone-900 placeholder-stone-300 py-2 text-sm font-light outline-none focus:border-[#00b5d5] transition-all"
                  />
                </div>

                <div className="space-y-1 text-left relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-[#1e325c] font-bold transition-colors group-focus-within:text-[#00b5d5]">{content.labelPhone}</label>
                  <input
                    required
                    type="text"
                    value={emailOrPhone}
                    onChange={e => setEmailOrPhone(e.target.value)}
                    placeholder="+994 / info@example.com"
                    className="w-full bg-transparent border-b border-stone-200 text-stone-900 placeholder-stone-300 py-2 text-sm font-light outline-none focus:border-[#00b5d5] transition-all"
                  />
                </div>

                <div className="space-y-1 text-left relative group">
                  <label className="block text-[10px] uppercase tracking-widest text-[#1e325c] font-bold transition-colors group-focus-within:text-[#00b5d5]">{content.labelMsg}</label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder={content.placeholderMsg}
                    className="w-full bg-transparent border-b border-stone-200 text-stone-900 placeholder-stone-300 py-2 text-xs font-light outline-none focus:border-[#00b5d5] transition-all resize-none leading-relaxed"
                  />
                </div>
              </div>

              {process.env.NODE_ENV === 'production' && (
                <div className="flex justify-center mt-4">
                  <ReCAPTCHA
                    sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
                    onChange={(val) => setCaptchaValue(val)}
                  />
                </div>
              )}

              {error && (
                <p className="text-xs text-rose-500 font-medium">{error}</p>
              )}

              <motion.button
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                type="submit"
                disabled={loading}
                className="relative w-full bg-linear-to-r from-[#ff6c02] to-[#e55f00] hover:from-[#f26400] hover:to-[#d45500] disabled:bg-stone-300 text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-xl transition-shadow cursor-pointer shadow-sm hover:shadow-md flex items-center justify-center gap-2"
              >
                <SnowCap compact />
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : content.btn}
              </motion.button>
            </form>
          )}
          </motion.div>
        </div>

        {/* info i karta sprava */}
        <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 lg:pl-4">
          <ScrollReveal type="blurUp" delay={0.05} className="space-y-2 text-left">
            <span className="text-[#00b5d5] text-[10px] font-bold tracking-widest uppercase bg-white/60 px-3 py-1 rounded-md inline-block border border-white">
              {content.tag}
            </span>
            <h2 className="text-3xl md:text-4xl font-light font-serif tracking-tight text-[#1e325c] leading-tight">
              <TextReveal key={content.title} text={content.title} delay={0.08} />
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left text-xs">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className="p-4 bg-white/55 hover:bg-white/85 border border-white/70 rounded-xl md:col-span-2 space-y-1 backdrop-blur-xs shadow-xs hover:shadow-md transition-colors"
            >
              <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-widest">{content.loc}</span>
              <p className="text-stone-800 font-light text-sm leading-snug whitespace-pre-line">
                {(settings?.address as any)?.[currentLang] || content.address}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className="p-4 bg-white/55 hover:bg-white/85 border border-white/70 rounded-xl space-y-1 backdrop-blur-xs shadow-xs hover:shadow-md transition-colors"
            >
              <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-widest">{content.reception}</span>
              <div className="flex flex-col space-y-0.5">
                {settings?.reception ? (
                  settings.reception.split('\n').map((phone, i) => (
                    <a key={i} href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="text-stone-900 hover:text-[#00b5d5] transition-colors font-light text-sm">{phone}</a>
                  ))
                ) : (
                  <>
                    <a href="tel:+994502233285" className="text-stone-900 hover:text-[#00b5d5] transition-colors font-light text-sm">(+994) 50 223 32 85</a>
                    <a href="tel:+994517895555" className="text-stone-900 hover:text-[#00b5d5] transition-colors font-light text-sm">(+994) 51 789 55 55</a>
                  </>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
              className="p-4 bg-white/55 hover:bg-white/85 border border-white/70 rounded-xl space-y-1 backdrop-blur-xs shadow-xs hover:shadow-md transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-widest">Digital Concierge</span>
                <a href={`mailto:${settings?.email || 'info@afhotel.az'}`} className="inline-block mt-0.5 text-stone-900 hover:text-[#00b5d5] transition-colors font-light text-sm underline decoration-[#00b5d5]/30 underline-offset-4">
                  {settings?.email || 'info@afhotel.az'}
                </a>
              </div>
            </motion.div>
          </div>

          {/* interaktivnaya karta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full h-72 sm:h-80 bg-stone-100 border-2 border-white ring-1 ring-stone-200/70 rounded-2xl overflow-hidden shadow-lg relative group">
              <iframe
                title="AF Hotel & Aqua Park Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.073400585868!2d49.7997864765691!3d40.54045514870535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m2s9x403080641b9bf8e7%3A0x7d6f5552db6a2ecb!2sAF%20Hotel%20%26%20Aqua%20Park!5e0!3m2!1sru!2saz!4v1717500000000!5m2!1sru!2saz"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
              <a
                href="https://www.google.com/maps/search/?api=1&query=AF+Hotel+Aqua+Park,+Novkhani,+Azerbaijan"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-[#1e325c] text-[#1e325c] hover:text-white text-[11px] font-semibold shadow-md ring-1 ring-black/5 transition-colors duration-200"
              >
                <span>{content.openMap}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}