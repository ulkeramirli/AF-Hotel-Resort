'use client';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSettings } from '@/contexts/SettingsContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CalendarCheck, BedDouble, Waves, Star, ArrowRight, ChevronDown, Snowflake, Lock } from 'lucide-react';
import TextReveal from './TextReveal';
import SnowCap from './SnowCap';

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const { t, language } = useLanguage();
  const { settings } = useSettings();
  const bookingEnabled = settings?.bookingEnabled !== false;
  const router = useRouter();

  const bookingClosedLabel =
    language === 'ru'
      ? 'Бронь закрыта'
      : language === 'en'
      ? 'Booking closed'
      : 'Bron bağlıdır';

  const nyLabel =
    language === 'ru'
      ? 'Новый Год · 2027'
      : language === 'en'
      ? 'New Year · 2027'
      : 'Yeni İl · 2027';

  const handleNav = (path: string, hash: string) => {
    if (window.innerWidth >= 1024) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(path);
    }
  };

  const handleScrollCue = () => {
    if (window.innerWidth >= 1024) {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('mobile-overview')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featureItems = [
    { path: '/rooms', hash: 'rooms', icon: '/bed.png', alt: 'Rooms', label: t.hero.f1 },
    { path: '/aquapark', hash: 'aquapark', icon: '/aqua-park1.png', alt: 'Aquapark', label: t.hero.f2 },
    { path: '/wonderland', hash: 'wonderland', icon: '/carousel.png', alt: 'Lunapark', label: t.hero.f4 },
    { path: '/restoran', hash: 'restoran', icon: '/spoon.png', alt: 'Restaurant', label: t.hero.f3 },
  ];

  const heroStats = [
    { icon: BedDouble, value: '350+', label: t.hero.statRooms, bg: 'bg-[#00b5d5]/10', iconClass: 'text-[#00b5d5]' },
    { icon: Waves, value: '10+', label: t.hero.statAqua, bg: 'bg-[#00b5d5]/10', iconClass: 'text-[#00b5d5]' },
    { icon: Star, value: '4.9', label: t.hero.statRating, bg: 'bg-amber-50', iconClass: 'text-amber-500 fill-amber-400' },
  ];

  return (
    <section className="relative min-h-[95vh] lg:min-h-screen pt-40 sm:pt-44 lg:pt-44 pb-20 lg:pb-24 flex items-center bg-stone-50 overflow-hidden select-none">
      {/* fon */}
      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: easeOut }}
        className="absolute inset-0 z-0 w-full h-full"
      >
        <Image
          src="/AF-aqua.jpg"
          alt="AF Hotel Grand Aquapark"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[25%_center] md:object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40 md:bg-black/30 lg:bg-none" />
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(105deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.70) 40%, rgba(0,0,0,0.05) 100%)',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-8 items-center">
        {/* levaya chast */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-6 lg:space-y-8 text-center lg:text-left">
          <div className="space-y-4 md:space-y-5">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: easeOut }}
                className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-sm lg:bg-[#00b5d5]/10 border border-white/30 lg:border-[#00b5d5]/20 px-4 py-1.5 rounded-full"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff6c02] animate-pulse shrink-0" />
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white lg:text-[#00b5d5]">
                  {t.hero.line1}
                </span>
              </motion.div>

              {/* noviy qod beydj */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.12, ease: easeOut }}
                className="inline-flex items-center gap-1.5 bg-linear-to-r from-[#dc2626]/90 to-[#b91c1c]/90 text-white border border-amber-200/50 px-3.5 py-1.5 rounded-full shadow-sm"
              >
                <Snowflake className="w-3 h-3 text-amber-200 shrink-0" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">
                  {nyLabel}
                </span>
              </motion.div>
            </div>

            <div>
              <h1
                className="text-[2rem] min-[390px]:text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-6xl font-serif font-medium leading-[1.12] tracking-wide text-[#1e325c] wrap-break-word whitespace-normal filter-[drop-shadow(0_0_15px_rgba(255,255,255,0.8))_drop-shadow(0_0_30px_rgba(255,255,255,0.8))] lg:filter-none"
                style={{ fontFamily: 'var(--font-cormorant), serif' }}
              >
                <TextReveal key={t.hero.line2} text={t.hero.line2} delay={0.1} centerMobile />
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: easeOut }}
              className="text-xs font-light uppercase tracking-[0.15em] text-white/90 lg:text-stone-500 [text-shadow:0_2px_8px_rgba(0,0,0,0.6)] lg:text-shadow-none"
            >
              {t.hero.sub}
            </motion.p>
          </div>

          {/* kartochki */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-4 pt-4 lg:pt-6 max-w-lg md:max-w-xl mx-auto lg:mx-0">
            {featureItems.map((item, idx) => (
              <motion.button
                key={item.hash}
                initial={{ opacity: 0, x: -24, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 + idx * 0.07, ease: easeOut }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleNav(item.path, item.hash)}
                className="w-full h-full flex flex-row items-center gap-2.5 sm:gap-3 bg-white/95 hover:bg-white p-3 sm:p-4 rounded-2xl border border-stone-100 shadow-[0_6px_20px_rgba(0,0,0,0.08)] cursor-pointer text-left transition-shadow hover:shadow-[0_12px_28px_rgba(0,0,0,0.13)] group min-w-0"
              >
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#00b5d5]/10 flex items-center justify-center shrink-0 border border-[#00b5d5]/20 group-hover:scale-105 transition-transform duration-200">
                  <Image
                    src={item.icon}
                    alt={item.alt}
                    width={32}
                    height={32}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain opacity-90"
                  />
                </div>
                <p className="text-[11.5px] sm:text-xs text-stone-700 font-medium leading-snug tracking-wide min-w-0 wrap-break-word">
                  {item.label}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* pravaya panel */}
        <motion.div
          initial={{ opacity: 0, x: 32, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: easeOut }}
          className="lg:col-span-6 xl:col-span-5 w-full flex justify-center lg:justify-end mt-4 lg:mt-0"
        >
          <div className="bg-white/95 rounded-2xl p-5 sm:p-7 w-full max-w-md shadow-[0_16px_40px_rgba(30,50,92,0.10)] border border-white/60 space-y-4 sm:space-y-5">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pb-4 sm:pb-5 border-b border-stone-100/70">
              {heroStats.map((st, idx) => {
                const Icon = st.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.32 + idx * 0.08, ease: easeOut }}
                    className="text-center space-y-1"
                  >
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 ${st.bg} rounded-xl flex items-center justify-center mx-auto`}>
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${st.iconClass}`} />
                    </div>
                    <p className="text-lg sm:text-xl font-bold text-[#1e325c]">{st.value}</p>
                    <p className="text-[10px] font-medium text-stone-500 uppercase tracking-widest">
                      {st.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-start gap-3 p-3 bg-stone-50 rounded-xl border border-stone-100">
              <div className="flex -space-x-2 shrink-0 mt-0.5">
                {['#00b5d5', '#ff6c02', '#1e325c'].map((c, i) => (
                  <div
                    key={i}
                    className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: c }}
                  >
                    {['A', 'K', 'L'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-[11px] text-stone-500 leading-snug">{t.hero.review}</p>
              </div>
            </div>

            <div className="space-y-3">
              {bookingEnabled ? (
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push('/booking')}
                  className="relative flex items-center justify-center gap-2 w-full bg-[#ff6c02] hover:bg-[#e55f00] text-white text-[13px] font-semibold uppercase tracking-widest py-4 rounded-2xl transition-colors shadow-md shadow-[#ff6c02]/30 cursor-pointer"
                >
                  <SnowCap />
                  <CalendarCheck className="w-4 h-4" />
                  {t.hero.bookBtn}
                </motion.button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex items-center justify-center gap-2 w-full bg-stone-100 text-stone-400 border border-stone-200 text-[13px] font-semibold uppercase tracking-widest py-4 rounded-2xl cursor-not-allowed"
                >
                  <Lock className="w-4 h-4" />
                  {bookingClosedLabel}
                </button>
              )}
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => router.push('/rooms')}
                className="flex items-center justify-center gap-2 w-full bg-white/90 border border-[#1e325c]/20 hover:border-[#00b5d5] hover:bg-[#00b5d5]/5 text-[#1e325c] text-[13px] font-semibold uppercase tracking-widest py-3.5 rounded-2xl transition-colors cursor-pointer"
              >
                {t.hero.btnRooms}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            <p className="text-center text-[10px] text-stone-400 font-medium">
              📍 Novxanı, Bakı · Xəzər sahili
            </p>
          </div>
        </motion.div>
      </div>

      {/* knopka vniz */}
      <button
        type="button"
        aria-label="Scroll down"
        onClick={handleScrollCue}
        className="flex flex-col items-center gap-1.5 absolute bottom-5 lg:bottom-7 left-1/2 -translate-x-1/2 z-20 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-white/60 shadow-md flex items-center justify-center text-[#1e325c] transition-transform duration-300 group-hover:translate-y-1">
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </button>
    </section>
  );
}
