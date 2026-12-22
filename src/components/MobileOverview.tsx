"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import TextReveal from "./TextReveal";
import {
  BedDouble,
  Waves,
  FerrisWheel,
  UtensilsCrossed,
  Info,
  ArrowUpRight,
  Star,
  Clock,
  MapPin,
  Users,
} from "lucide-react";

const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

const sections = [
  {
    key: "rooms",
    href: "/rooms",
    icon: BedDouble,
    image: "/rooms.jpg",
    gradient: "from-[#1e325c]/80 via-[#1e325c]/60 to-[#0f1b35]/80",
    accent: "#c5a880",
    glow: "rgba(197,168,128,0.25)",
    labels: {
      az: { title: "Otaqlar & Koteclər", sub: "Rahat istirahət" },
      en: { title: "Rooms & Cottages", sub: "Comfortable stay" },
      ru: { title: "Номера & Коттеджи", sub: "Комфортный отдых" },
    },
    badge: { az: "4★ Komfort", en: "4★ Comfort", ru: "4★ Комфорт" },
    large: true,
  },
  {
    key: "about",
    href: "/about",
    icon: Info,
    image: "/AF-aqua.jpg",
    gradient: "from-[#143314]/80 via-[#1a4d1a]/60 to-[#1f5c1f]/80",
    accent: "#4ade80",
    glow: "rgba(74,222,128,0.2)",
    labels: {
      az: { title: "Haqqımızda", sub: "AF Hotel kompleksi" },
      en: { title: "About Us", sub: "AF Hotel Complex" },
      ru: { title: "О Нас", sub: "Комплекс AF Hotel" },
    },
    badge: { az: "Kəşf Et", en: "Explore", ru: "Узнать" },
    large: false,
  },
  {
    key: "aquapark",
    href: "/aquapark",
    icon: Waves,
    image: "/AF-aqua3.jpg",
    gradient: "from-[#004e7c]/80 via-[#006fa5]/60 to-[#0097c4]/80",
    accent: "#5dd8f4",
    glow: "rgba(0,181,213,0.3)",
    labels: {
      az: { title: "Aqua Park", sub: "Su əyləncəsi" },
      en: { title: "Aqua Park", sub: "Water fun" },
      ru: { title: "Аква-Парк", sub: "Водные развлечения" },
    },
    badge: { az: "Açıqdır", en: "Open", ru: "Открыто" },
    large: false,
  },
  {
    key: "wonderland",
    href: "/wonderland",
    icon: FerrisWheel,
    image: "/af-park.jpg",
    gradient: "from-[#5b1a8b]/80 via-[#7c2e9e]/60 to-[#9b44c0]/80",
    accent: "#f59e0b",
    glow: "rgba(245,158,11,0.25)",
    labels: {
      az: { title: "AF Park", sub: "Möhtəşəm atraksionlar" },
      en: { title: "AF Park", sub: "Amazing attractions" },
      ru: { title: "AF Park", sub: "Удивительные аттракционы" },
    },
    badge: { az: "Açıqdır", en: "Open", ru: "Открыто" },
    large: false,
  },
  {
    key: "restoran",
    href: "/restoran",
    icon: UtensilsCrossed,
    image: "/restoran1.jpg",
    gradient: "from-[#5c2200]/80 via-[#7a3000]/60 to-[#9c4200]/80",
    accent: "#fb923c",
    glow: "rgba(249,115,22,0.25)",
    labels: {
      az: { title: "Restoran", sub: "Ləziz təamlar" },
      en: { title: "Restaurant", sub: "Delicious meals" },
      ru: { title: "Ресторан", sub: "Вкусные блюда" },
    },
    badge: { az: "Açıqdır", en: "Open", ru: "Открыто" },
    large: false,
  },
];

const stats = [
  { icon: Star, value: "4.9", key: "rating", label: { az: "Reytinq", en: "Rating", ru: "Рейтинг" } },
  { icon: BedDouble, value: "350+", key: "rooms", label: { az: "Otaq", en: "Rooms", ru: "Номеров" } },
  { icon: Users, value: "500+", key: "guests", label: { az: "Qonaq", en: "Guests", ru: "Гостей" } },
  { icon: Clock, value: "24/7", key: "service", label: { az: "Servis", en: "Service", ru: "Сервис" } },
  { icon: MapPin, value: "Novxanı", key: "loc", label: { az: "Ünvan", en: "Location", ru: "Адрес" } },
];

export default function MobileOverview() {
  const { language } = useLanguage();
  const l = (language as "az" | "en" | "ru") || "az";

  const heading = {
    az: { tag: "XOŞ GƏLMİŞSİNİZ", title: "AF Hotel & Aqua Park", sub: "Gözəl, əyləncə və rahat istirahət — hamısı bir yerdə" },
    en: { tag: "WELCOME TO", title: "AF Hotel & Aqua Park", sub: "Comfort, fun and relaxation — all in one place" },
    ru: { tag: "ДОБРО ПОЖАЛОВАТЬ", title: "AF Hotel & Aqua Park", sub: "Комфорт, веселье и отдых — всё в одном месте" },
  }[l];

  return (
    <section
      id="mobile-overview"
      className="block lg:hidden relative overflow-hidden bg-[#fcfbf7] pb-16 pt-12"
    >
      {/* fonoviye kruqi */}
      <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#00b5d5]/8 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 -left-10 w-44 h-44 rounded-full bg-[#c5a880]/8 blur-2xl pointer-events-none" />

      <div className="relative z-10 px-4 sm:px-6 md:px-8">
        {/* zaqolovok */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-10 space-y-3 md:space-y-4"
        >
          <div className="flex items-center gap-3">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeOut }}
              style={{ originX: 0 }}
              className="w-10 h-0.5 bg-[#00b5d5]"
            />
            <p className="text-xs sm:text-sm font-bold tracking-[0.22em] sm:tracking-[0.3em] text-[#00b5d5] uppercase">
              {heading.tag}
            </p>
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#1e325c] leading-tight tracking-tight drop-shadow-sm">
            <TextReveal key={heading.title} text={heading.title} delay={0.05} />
          </h2>
          <p className="text-base sm:text-lg text-stone-500 font-medium leading-relaxed max-w-lg">
            {heading.sub}
          </p>
        </motion.div>

        {/* stati */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar mb-8 pb-1">
          {stats.map((s, idx) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: easeOut }}
              className="flex-none flex flex-col items-center gap-1.5 bg-white border border-stone-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)] rounded-[20px] px-5 py-4 min-w-21.25"
            >
              <s.icon className="w-5 h-5 text-[#00b5d5]" />
              <span className="text-base font-black text-[#1e325c]">{s.value}</span>
              <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest text-center leading-tight">
                {s.label[l]}
              </span>
            </motion.div>
          ))}
        </div>

        {/* setka razdelov */}
        <div className="grid grid-cols-2 gap-3">
          {sections.map((sec, i) => {
            const Icon = sec.icon;
            const label = sec.labels[l];
            const badgeText = sec.badge[l];
            const isLarge = sec.large;
            const isLeftCol = i % 2 === 1;

            return (
              <motion.div
                key={sec.key}
                initial={
                  isLarge
                    ? { opacity: 0, y: 22, scale: 0.96 }
                    : { opacity: 0, x: isLeftCol ? -26 : 26, y: 14 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                whileTap={{ scale: 0.97 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: isLarge ? 0 : ((i - 1) % 2) * 0.08,
                  ease: easeOut,
                }}
                className={isLarge ? "col-span-2" : "col-span-1"}
              >
                <Link href={sec.href} className="block group relative overflow-hidden rounded-[22px] shadow-md">
                  <Image
                    src={sec.image}
                    alt={label.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-linear-to-br ${sec.gradient}`} />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

                  <div className={`relative z-10 flex flex-col justify-between ${isLarge ? "p-5 sm:p-6 min-h-52 sm:min-h-55" : "p-3.5 sm:p-5 min-h-40 sm:min-h-44"}`}>
                    <div className="flex items-start justify-between">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${sec.accent}33`, border: `1px solid ${sec.accent}55` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: sec.accent }} />
                      </div>
                      <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center group-hover:bg-white/25 transition-all">
                        <ArrowUpRight className="w-3.5 h-3.5 text-white/80 group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span
                        className={`inline-flex items-center font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${isLarge ? "text-[10px]" : "text-[9px]"}`}
                        style={{ backgroundColor: `${sec.accent}30`, color: sec.accent }}
                      >
                        {badgeText}
                      </span>
                      <h3 className={`font-bold text-white leading-tight [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] ${isLarge ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>
                        {label.title}
                      </h3>
                      <p className={`text-white/90 font-medium leading-snug [text-shadow:0_1px_4px_rgba(0,0,0,0.8)] ${isLarge ? "text-sm" : "text-xs"}`}>
                        {label.sub}
                      </p>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-white/0 group-active:bg-white/10 transition-all duration-200 rounded-[22px]" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
