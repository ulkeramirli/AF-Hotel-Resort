'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { useState, useEffect } from 'react';
import { getAbout } from '@/services/api';
import type { About as AboutType } from '@/types/api';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import TextReveal from './TextReveal';
import SnowCap from './SnowCap';

export default function About() {
  const { language } = useLanguage();
  const l = language;

  const ABOUT = {
    az: { 
      tag: "Haqqımızda",
      title: "Sadəcə Otel Deyil. Tam Bir Dünya.",
      p1: "Novxanıda, Xəzər dənizinin sahilindəki AF Hotel & Aqua Park — bu, Bakının ən gözəl künclərindən birindəki dünya standartlı kurortdur. Qızılı çimərliyi, saf havası və panoramik dəniz mənzərəsi ilə hər gün yeni bir sehir yaradırıq.",
      p2: "Geniş otaqlar, rahat villalar, bölgənin ən böyük Aqua Parkı, çoxmütbəxli restoranlar, spa mərkəzi, uşaq klubu, idman meydançaları — hamısı bir ərazidə. Burada hər yaş üçün öz möcüzəli anı var.",
      p3: "Hər qonağımıza fərdi yanaşırıq, çünki inanırıq ki, mükəmməl istirahət ümumi deyil — şəxsidir. Komandamız 24/7 sizin xidmətinizdədir.",
      p4: "Xəzər sahilinin ən dəyərli ünvanına xoş gəlmisiniz — burada hər an xatirəyə çevrilir.",
      more: "Otaqlara Bax"
    },
    en: {
      tag: "About Us",
      title: "Not Just a Hotel. An Entire World.",
      p1: "Perched on the golden shores of the Caspian Sea in Novkhani, AF Hotel & Aqua Park is a world-class resort unlike any other near Baku. Every day here is shaped by sea breezes, golden sand, and panoramic horizons that stretch to infinity.",
      p2: "Spacious rooms, comfortable villas, the region's largest Aqua Park, multi-cuisine restaurants, a full-service spa, kids' club, and sports facilities — all within a single breathtaking destination. Every age finds its own kind of magic here.",
      p3: "We treat every guest as an individual, because we believe perfect rest is not one-size-fits-all — it's personal. Our team is at your service around the clock.",
      p4: "Welcome to the most cherished address on the Caspian coast — where every moment becomes a memory.",
      more: "Explore Rooms"
    },
    ru: {
      tag: "О нас",
      title: "Не просто отель. Целый мир.",
      p1: "Расположенный на золотом берегу Каспия в Новханы, AF Hotel & Aqua Park — это курорт мирового класса, которому нет аналогов вблизи Баку. Каждый день здесь наполнен морским бризом, тёплым песком и горизонтом, уходящим в бесконечность.",
      p2: "Просторные номера, комфортные виллы, крупнейший в регионе аквапарк, рестораны с несколькими кухнями мира, спа, детский клуб и спортивные площадки — всё в одном месте. Каждый возраст находит здесь своё волшебство.",
      p3: "Мы относимся к каждому гостю индивидуально, потому что убеждены: идеальный отдых — это не универсальный шаблон, это персональная история. Наша команда к вашим услугам круглосуточно.",
      p4: "Добро пожаловать на самый ценный адрес каспийского побережья — здесь каждый момент превращается в воспоминание.",
      more: "Посмотреть Номера"
    }
  };

  const about = ABOUT[l];

  const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const mainRevealVariants: Variants = {
    hidden: {
      opacity: 0,
      scale: 0.94,
      y: 24,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: easeOut },
    },
  };

  const fanLeftVariants: Variants = {
    hidden: { opacity: 0, x: -32, rotate: -2.5 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: { delay: i * 0.09, duration: 0.65, ease: easeOut },
    }),
  };

  const fanRightVariants: Variants = {
    hidden: { opacity: 0, x: 32, rotate: 2.5 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: { delay: i * 0.09 + 0.06, duration: 0.65, ease: easeOut },
    }),
  };

  const textContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.05 }
    }
  };

  const textItemVariants: Variants = {
    hidden: { opacity: 0, x: 24 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: easeOut }
    }
  };

  const [dbAbout, setDbAbout] = useState<AboutType | null>(null);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await getAbout();
        setDbAbout(data);
      } catch (error) {
        console.error("Failed to fetch about:", error);
      }
    };
    fetchAbout();
  }, []);

  const displayTitle = dbAbout ? (dbAbout.title as any)?.[l] || "" : about.title;

  const images = dbAbout?.images?.length === 5 
    ? dbAbout.images 
    : [
        "/about/about-1.jpg",
        "/about/about-2.jpg",
        "/about/about-3.jpg",
        "/about/about-4.jpg",
        "/about/about-5.jpg"
      ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 3500, stopOnInteraction: false })]);

  return (
    <section id="about" className="py-16 md:py-32 bg-transparent scroll-mt-20 select-none overflow-hidden font-sans">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 lg:gap-24 items-center">

        <div className="lg:col-span-7 flex flex-col items-center gap-4 lg:gap-6 w-full py-4">
          <motion.div
            variants={mainRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="w-full overflow-hidden rounded-2xl lg:rounded-4xl shadow-xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[0]}
              className="w-full h-auto hover:scale-[1.04] transition-transform duration-700 ease-out"
              alt="1"
            />
          </motion.div>
          
          <div className="grid grid-cols-2 gap-3 lg:gap-5 w-full">
            <div className="flex flex-col gap-3 lg:gap-5">
              <motion.div custom={0} variants={fanLeftVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} className="w-full overflow-hidden rounded-xl lg:rounded-2xl shadow-md transition-shadow duration-300 hover:shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[1]} className="w-full h-auto hover:scale-105 transition-transform duration-500 ease-out" alt="2" />
              </motion.div>
              <motion.div custom={1} variants={fanLeftVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} className="w-full overflow-hidden rounded-xl lg:rounded-2xl shadow-md transition-shadow duration-300 hover:shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[3]} className="w-full h-auto hover:scale-105 transition-transform duration-500 ease-out" alt="4" />
              </motion.div>
            </div>

            <div className="flex flex-col gap-3 lg:gap-5">
              <motion.div custom={0} variants={fanRightVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} className="w-full overflow-hidden rounded-xl lg:rounded-2xl shadow-md transition-shadow duration-300 hover:shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[2]} className="w-full h-auto hover:scale-105 transition-transform duration-500 ease-out" alt="3" />
              </motion.div>
              <motion.div custom={1} variants={fanRightVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }} className="w-full overflow-hidden rounded-xl lg:rounded-2xl shadow-md transition-shadow duration-300 hover:shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={images[4]} className="w-full h-auto hover:scale-105 transition-transform duration-500 ease-out" alt="5" />
              </motion.div>
            </div>
          </div>
        </div>


        {/* tekst sprava */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={textContainerVariants}
          className="lg:col-span-5 relative pl-5 sm:pl-7 space-y-6"
        >
          <div aria-hidden="true" className="absolute left-0 top-1 bottom-2 w-[2px] rounded-full bg-stone-200/70 overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: easeOut }}
              style={{ transformOrigin: 'top' }}
              className="w-full h-full bg-linear-to-b from-[#00b5d5] via-[#38bdf8] to-[#ff6c02]"
            />
          </div>

          <div className="space-y-4">
            <motion.div variants={textItemVariants} className="flex items-center gap-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: easeOut }}
                style={{ originX: 0 }}
                className="w-10 h-px bg-[#00b5d5]"
              />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#00b5d5]">
                {about.tag}
              </span>
            </motion.div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium text-[#1e325c] tracking-tight font-serif leading-none wrap-break-word whitespace-normal">
              <TextReveal key={displayTitle} text={displayTitle} delay={0.08} />
            </h2>
          </div>

          <motion.div variants={textItemVariants} className="space-y-4 text-xs md:text-sm text-stone-500 font-light leading-relaxed max-w-xl">
            {dbAbout ? (
              <div className="prose prose-stone prose-lg text-stone-500 leading-relaxed font-light wrap-break-word whitespace-normal [&>p]:wrap-break-word [&>p]:whitespace-normal" dangerouslySetInnerHTML={{ __html: (dbAbout.description as any)?.[l] || "" }} />
            ) : (
              <>
                <p>{about.p1}</p>
                <p>{about.p2}</p>
                <p>{about.p3}</p>
                <p>{about.p4}</p>
              </>
            )}
          </motion.div>

          <motion.div variants={textItemVariants} className="pt-4 border-t border-stone-200/60 max-w-xs">
            <p className="font-serif italic text-xl text-[#1e325c] tracking-wide">
              AF Hotel & Resort
            </p>
          </motion.div>

          <motion.div variants={textItemVariants} className="pt-4">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#rooms"
              className="relative inline-flex items-center gap-2.5 justify-center bg-[#1e325c] hover:bg-[#162545] text-white text-[10px] font-medium uppercase tracking-[0.18em] px-8 py-3.5 rounded-lg transition-colors duration-300 shadow-sm hover:shadow-md"
            >
              <SnowCap compact />
              {about.more}
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
            </motion.a>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}