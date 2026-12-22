"use client";
import { useState, useEffect, use, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Users,
  Maximize2,
  Check,
  Loader2,
  Star,
  Share2,
  Bed,
  Bath,
  MapPin,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Clock,
  ShieldCheck,
  Phone,
  Expand,
  X,
  Sparkles,
  Lock,
} from "lucide-react";
import { getPublicRoomById } from "@/services/api";
import type { PublicRoom } from "@/services/api";
import { toggleFavorite, isFavorite } from "@/lib/favorites";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useSettings } from "@/contexts/SettingsContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import TextReveal from "@/components/TextReveal";
import SnowCap from "@/components/SnowCap";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const content = {
  az: {
    back: "Geri",
    book: "İndi Rezerv Et",
    overview: "Ümumi Baxış",
    amenities: "Otaq Üstünlükləri",
    rules: "Bron Qaydaları",
    location: "Ünvan",
    share: "Paylaş",
    copied: "Link kopyalandı",
    reviews: "Rəy",
    roomBadge: "AF Hotel Resort",
    notFound: "Otaq tapılmadı",
    bed: "Yataq",
    bath: "Hamam",
    guests: "Qonaq",
    area: "Sahə",
    pricePerNight: "Bir gecəlik qiymət",
    night: "gecə",
    checkIn: "Giriş (Check-in)",
    checkOut: "Çıxış (Check-out)",
    checkInTime: "Standart giriş vaxtı: 14:00-dan etibarən",
    checkInId: "Qeydiyyat masasında şəxsiyyəti təsdiq edən sənəd tələb olunur",
    checkOutLate: "Gec çıxış seçimləri mövcuddur",
    checkOutTime: "Otaq açarlarının saat 12:00-a qədər təhvil verilməsi",
    bestRate: "Rəsmi saytda ən sərfəli qiymət",
    bestRateShort: "Ən yaxşı qiymət",
    freeCancel: "24/7 Qəbul şöbəsi dəstəyi",
    callUs: "Zəng et",
    photos: "foto",
    bookingClosed: "Bron müvəqqəti bağlıdır",
  },
  en: {
    back: "Back",
    book: "Book Now",
    overview: "Overview",
    amenities: "Room Amenities",
    rules: "Booking Rules",
    location: "Location",
    share: "Share",
    copied: "Link copied",
    reviews: "Reviews",
    roomBadge: "AF Hotel Resort",
    notFound: "Room not found",
    bed: "Bed",
    bath: "Bath",
    guests: "Guests",
    area: "Area",
    pricePerNight: "Price per night",
    night: "night",
    checkIn: "Check-in",
    checkOut: "Check-out",
    checkInTime: "Standard check-in time from 14:00",
    checkInId: "Identity card required at counter",
    checkOutLate: "Late check-out options available",
    checkOutTime: "Room keys return by 12:00 PM",
    bestRate: "Best direct official rate",
    bestRateShort: "Best rate",
    freeCancel: "24/7 Reception support",
    callUs: "Call Us",
    photos: "photos",
    bookingClosed: "Booking temporarily closed",
  },
  ru: {
    back: "Назад",
    book: "Забронировать",
    overview: "Обзор номера",
    amenities: "Удобства в номере",
    rules: "Правила проживания",
    location: "Локация",
    share: "Поделиться",
    copied: "Ссылка скопирована",
    reviews: "Отзывов",
    roomBadge: "AF Hotel Resort",
    notFound: "Номер не найден",
    bed: "Кровать",
    bath: "Ванная",
    guests: "Гостей",
    area: "Площадь",
    pricePerNight: "Цена за ночь",
    night: "ночь",
    checkIn: "Заезд (Check-in)",
    checkOut: "Выезд (Check-out)",
    checkInTime: "Стандартное время заезда с 14:00",
    checkInId: "На стойке регистрации требуется удостоверение личности",
    checkOutLate: "Доступны варианты позднего выезда",
    checkOutTime: "Сдача ключей от номера до 12:00",
    bestRate: "Лучшая цена на официальном сайте",
    bestRateShort: "Лучшая цена",
    freeCancel: "Поддержка ресепшн 24/7",
    callUs: "Позвонить",
    photos: "фото",
    bookingClosed: "Бронь временно закрыта",
  },
};

type LanguageKey = keyof typeof content;

export default function RoomDetailPageClient({
  params,
  inModal = false,
}: {
  params: Promise<{ id: string }>;
  inModal?: boolean;
}) {
  const { id } = use(params);
  const { language } = useLanguage();
  const { currency } = useCurrency();
  const { settings: siteSettings } = useSettings();
  const bookingEnabled = siteSettings?.bookingEnabled !== false;

  const l: LanguageKey = language && language in content ? (language as LanguageKey) : "az";
  const c = content[l];
  const router = useRouter();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [room, setRoom] = useState<PublicRoom | null>(null);
  const [loading, setLoading] = useState(true);
  const [fav, setFav] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [imgDir, setImgDir] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const priceCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    getPublicRoomById(id)
      .then((data) => {
        if (!cancelled) {
          setRoom(data);
          if (data) setFav(isFavorite(data.id));
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    const onScroll = () => {
      if (!priceCardRef.current) return;
      const rect = priceCardRef.current.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!lightboxOpen || !room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setImgDir(1);
        setActiveImg((p) => (p + 1) % room.images.length);
      }
      if (e.key === "ArrowLeft") {
        setImgDir(-1);
        setActiveImg((p) => (p - 1 + room.images.length) % room.images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, room]);

  const handleFav = () => {
    if (!room) return;
    setFav(toggleFavorite(room.id));
  };

  const handleBookingRedirect = () => {
    if (!room || !bookingEnabled) return;
    router.push(`/booking?roomId=${room.id}`);
  };

  const handleBack = () => {
    if (inModal) {
      router.back();
      return;
    }
    if (
      typeof window !== "undefined" &&
      document.referrer &&
      document.referrer.includes(window.location.host)
    ) {
      router.back();
    } else {
      router.push(isDesktop ? "/#rooms" : "/rooms");
    }
  };

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const shareUrl = window.location.href;
    const title = room?.title?.[l] || "AF Hotel & Aqua Park";
    try {
      if (navigator.share) {
        await navigator.share({ title, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {}
  };

  if (loading) {
    return (
      <div className={`${inModal ? "min-h-[60vh]" : "min-h-screen"} flex flex-col justify-center items-center gap-3 bg-[#fcfbf7]`}>
        <Loader2 className="w-7 h-7 animate-spin text-[#00b5d5]" />
      </div>
    );
  }

  if (!room) {
    return (
      <div className={`${inModal ? "min-h-[60vh]" : "min-h-screen"} flex flex-col justify-center items-center gap-4 text-stone-400 bg-[#fcfbf7] px-6 text-center`}>
        <p className="text-base font-semibold text-[#1e325c]">{c.notFound}</p>
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1e325c] text-white rounded-full shadow-md hover:bg-[#162545] transition-all font-semibold text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {c.back}
        </button>
      </div>
    );
  }

  const images = room.images?.length > 0 ? room.images : ["/AF-aqua.jpg"];
  const roomTitle = room.title[l] || room.title["az"] || room.title["en"] || "";
  const rawRoomDesc = room.desc[l] || room.desc["az"] || room.desc["en"] || "";
  const cleanRoomDesc = rawRoomDesc.replace(/&nbsp;/g, " ");
  const roomCapacity =
    room.capacity[l] || room.capacity["az"] || room.capacity["en"] || `2 ${c.guests}`;
  const roomIncludes =
    room.includes[l] || room.includes["az"] || room.includes["en"] || [];

  const priceDisplay =
    currency === "USD"
      ? `$${room.priceUsd || 0}`
      : currency === "EUR"
      ? `€${room.priceEur || 0}`
      : `${room.price} ₼`;

  const goPrev = () => {
    setImgDir(-1);
    setActiveImg((p) => (p - 1 + images.length) % images.length);
  };

  const goNext = () => {
    setImgDir(1);
    setActiveImg((p) => (p + 1) % images.length);
  };

  const specs = [
    { icon: Bed, label: c.bed, value: `${room.beds ?? 1}`, bg: "bg-[#00b5d5]/10", color: "text-[#00b5d5]" },
    { icon: Bath, label: c.bath, value: `${room.baths ?? 1}`, bg: "bg-sky-50", color: "text-sky-600" },
    { icon: Maximize2, label: c.area, value: room.size || "350 sqft", bg: "bg-amber-50", color: "text-amber-600" },
    { icon: Users, label: c.guests, value: roomCapacity, bg: "bg-[#1e325c]/8", color: "text-[#1e325c]" },
  ];

  const checkInLines =
    room.rulesCheckIn && (room.rulesCheckIn as any)[l]
      ? ((room.rulesCheckIn as any)[l] as string).split("\n").filter(Boolean)
      : [c.checkInTime, c.checkInId];

  const checkOutLines =
    room.rulesCheckOut && (room.rulesCheckOut as any)[l]
      ? ((room.rulesCheckOut as any)[l] as string).split("\n").filter(Boolean)
      : [c.checkOutTime, c.checkOutLate];

  return (
    <div
      className={`${
        inModal
          ? "min-h-dvh md:min-h-0 pt-5 pb-12 md:pt-7 md:pb-10"
          : "min-h-screen pb-28 lg:pb-24 pt-32 sm:pt-36 lg:pt-40"
      } bg-[#fcfbf7] text-stone-800 antialiased font-sans selection:bg-[#00b5d5]/15 relative overflow-x-hidden`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HotelRoom",
            name: roomTitle,
            description: cleanRoomDesc.replace(/<[^>]*>?/gm, ""),
            image: images,
            occupancy: {
              "@type": "QuantitativeValue",
              value: parseInt(room.capacity?.az?.match(/\d+/)?.[0] || "2", 10),
            },
            amenityFeature: roomIncludes.map((inc) => ({
              "@type": "LocationFeatureSpecification",
              name: inc,
              value: true,
            })),
            offers: {
              "@type": "Offer",
              price: room.price,
              priceCurrency: "AZN",
            },
          }),
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-195 h-105 rounded-full bg-linear-to-b from-[#00b5d5]/6 to-transparent blur-3xl z-0"
      />

      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 space-y-5 sm:space-y-7 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeOut }}
          className="flex items-center justify-between gap-2.5"
        >
          <motion.button
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBack}
            className="inline-flex items-center gap-2 h-10 px-4 bg-white/95 backdrop-blur-md border border-stone-200/80 shadow-xs rounded-full text-xs sm:text-sm font-semibold text-[#1e325c] hover:border-[#00b5d5]/50 hover:shadow-sm transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#00b5d5]" />
            <span>{c.back}</span>
          </motion.button>

          <div className={`flex items-center gap-2 ${inModal ? "md:pr-12" : ""}`}>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 bg-white/95 backdrop-blur-md border border-stone-200/80 shadow-xs rounded-full text-xs font-semibold text-[#1e325c] hover:border-[#00b5d5]/50 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600">{c.copied}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#00b5d5]" />
                  <span>{c.share}</span>
                </>
              )}
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleFav}
              aria-label="Favorite"
              className={`w-10 h-10 rounded-full border shadow-xs flex items-center justify-center transition-all cursor-pointer ${
                fav
                  ? "bg-rose-50 border-rose-200 text-rose-500"
                  : "bg-white/95 border-stone-200/80 text-stone-500 hover:text-rose-500"
              }`}
            >
              <motion.span
                key={fav ? "fav-on" : "fav-off"}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 16 }}
              >
                <Heart
                  className="w-4 h-4"
                  style={{ fill: fav ? "#e11d48" : "none", color: fav ? "#e11d48" : "currentColor" }}
                />
              </motion.span>
            </motion.button>
          </div>
        </motion.div>

        {/* qalereya */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: easeOut }}
          className="space-y-3"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            {images.length > 1 && (
              <div className="hidden md:flex flex-col gap-3 md:col-span-3 md:h-115 overflow-y-auto pr-1 gallery-scrollbar">
                {images.map((img, i) => {
                  const isActive = activeImg === i;
                  return (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setImgDir(i > activeImg ? 1 : -1);
                        setActiveImg(i);
                      }}
                      className={`relative shrink-0 aspect-4/3 rounded-2xl overflow-hidden transition-all cursor-pointer ${
                        isActive
                          ? "ring-2 ring-[#00b5d5] ring-offset-2 ring-offset-[#fcfbf7] shadow-md"
                          : "opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img || "/AF-aqua.jpg"}
                        alt={`${roomTitle} ${i + 1}`}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>
            )}

            <div
              className={`${
                images.length > 1 ? "md:col-span-9" : "md:col-span-12"
              } relative rounded-[22px] md:rounded-[26px] overflow-hidden bg-stone-200 shadow-[0_18px_50px_rgba(30,50,92,0.12)] border border-white aspect-4/3 md:aspect-auto md:h-115 group`}
            >
              <div className="w-full h-full relative">
                <AnimatePresence initial={false} custom={imgDir} mode="popLayout">
                  <motion.div
                    key={activeImg}
                    custom={imgDir}
                    initial={{ opacity: 0.25, x: imgDir > 0 ? 45 : -45, scale: 1.04 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0.25, x: imgDir > 0 ? -45 : 45, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: easeOut }}
                    onClick={() => setLightboxOpen(true)}
                    className="absolute inset-0 w-full h-full cursor-zoom-in"
                  >
                    <Image
                      src={images[activeImg] || "/AF-aqua.jpg"}
                      alt={roomTitle}
                      fill
                      sizes="(max-width: 1024px) 100vw, 75vw"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/45 via-black/10 to-transparent" />

              <div className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.16em] text-[#1e325c] shadow-sm">
                <Sparkles className="w-3 h-3 text-[#ff6c02]" />
                <span>{c.roomBadge}</span>
              </div>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setLightboxOpen(true)}
                aria-label="Fullscreen gallery"
                className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white backdrop-blur-md flex items-center justify-center text-[#1e325c] shadow-sm cursor-pointer transition-colors"
              >
                <Expand className="w-4 h-4" />
              </motion.button>

              {images.length > 1 && (
                <>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={goPrev}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur-md flex items-center justify-center text-[#1e325c] shadow-md cursor-pointer transition-all sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={goNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur-md flex items-center justify-center text-[#1e325c] shadow-md cursor-pointer transition-all sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>

                  <div className="absolute bottom-3.5 left-4 right-4 z-10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {images.slice(0, 7).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setImgDir(i > activeImg ? 1 : -1);
                            setActiveImg(i);
                          }}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            activeImg === i ? "w-6 bg-white" : "w-1.5 bg-white/55 hover:bg-white/80"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-[11px] font-semibold tabular-nums">
                      {activeImg + 1} / {images.length}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {images.length > 1 && (
            <div className="flex md:hidden gap-2.5 overflow-x-auto py-1 px-0.5 no-scrollbar snap-x">
              {images.map((img, i) => (
                <motion.button
                  key={i}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setImgDir(i > activeImg ? 1 : -1);
                    setActiveImg(i);
                  }}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 snap-center transition-all cursor-pointer ${
                    activeImg === i
                      ? "ring-2 ring-[#00b5d5] ring-offset-2 ring-offset-[#fcfbf7] opacity-100"
                      : "opacity-60"
                  }`}
                >
                  <Image
                    src={img || "/AF-aqua.jpg"}
                    alt=""
                    fill
                    sizes="90px"
                    className="object-cover"
                  />
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-1">
          <div className="lg:col-span-7 xl:col-span-8 space-y-6 sm:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: easeOut }}
              className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/60 shadow-[0_10px_34px_rgba(30,50,92,0.06)] space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200/70 rounded-full px-3 py-1 text-[11px] font-bold text-amber-700">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                    <span className="text-amber-600/70 font-medium">(245 {c.reviews})</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold text-[#1e325c] tracking-tight leading-tight">
                    <TextReveal key={roomTitle} text={roomTitle} delay={0.05} />
                  </h1>

                  <p className="text-xs text-stone-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#00b5d5] shrink-0" />
                    <span>AF Hotel & Aqua Park, Novkhani, Azerbaijan</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
                {specs.map((sp, idx) => {
                  const Icon = sp.icon;
                  return (
                    <motion.div
                      key={sp.label}
                      initial={{ opacity: 0, y: 16, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        type: "spring",
                        stiffness: 180,
                        damping: 18,
                        delay: idx * 0.06,
                      }}
                      whileHover={{ y: -3 }}
                      className="h-full flex flex-col items-center justify-center text-center gap-1.5 p-3 sm:p-3.5 rounded-2xl bg-[#f9fafb] border border-stone-100 hover:border-[#00b5d5]/30 transition-colors min-w-0"
                    >
                      <div className={`w-9 h-9 rounded-xl ${sp.bg} flex items-center justify-center shrink-0`}>
                        <Icon className={`w-4 h-4 ${sp.color}`} />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-400">
                        {sp.label}
                      </span>
                      <span className="text-xs sm:text-[13px] font-bold text-[#1e325c] leading-snug wrap-break-word w-full">
                        {sp.value}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div
                ref={priceCardRef}
                className="lg:hidden pt-4 border-t border-stone-100 space-y-4"
              >
                <div className="flex items-end justify-between flex-wrap gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block mb-0.5">
                      {c.pricePerNight}
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#1e325c] tracking-tight">
                        {priceDisplay}
                      </span>
                      <span className="text-xs text-stone-400 font-medium">/ {c.night}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full shrink-0">
                    <ShieldCheck className="w-3 h-3" />
                    {c.bestRateShort}
                  </span>
                </div>

                {bookingEnabled ? (
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleBookingRedirect}
                    className="relative w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-[#ff6c02] to-[#e55f00] hover:from-[#f26400] hover:to-[#d45500] text-white text-xs font-bold uppercase tracking-widest py-4 rounded-2xl shadow-[0_10px_24px_-4px_rgba(255,108,2,0.45)] transition-all cursor-pointer"
                  >
                    <SnowCap />
                    <CalendarCheck className="w-4 h-4" />
                    <span>{c.book}</span>
                  </motion.button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 bg-stone-100 text-stone-400 border border-stone-200 text-xs font-bold uppercase tracking-widest py-4 rounded-2xl cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{c.bookingClosed}</span>
                  </button>
                )}
              </div>
            </motion.div>

            {/* opisaniye */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: easeOut }}
              className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/60 shadow-[0_6px_24px_rgba(30,50,92,0.04)] space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-0.5 rounded-full bg-[#00b5d5]" />
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00b5d5]">
                  {c.overview}
                </h2>
              </div>

              <div
                className="text-sm sm:text-[15px] text-stone-600 leading-relaxed font-normal max-w-none wrap-break-word [&_p]:mb-3 [&_p:last-child]:mb-0 [&_img]:max-w-full"
                dangerouslySetInnerHTML={{ __html: cleanRoomDesc }}
              />
            </motion.div>

            {/* udobstva */}
            {roomIncludes.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.75, ease: easeOut }}
                className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/60 shadow-[0_6px_24px_rgba(30,50,92,0.04)] space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-0.5 rounded-full bg-[#00b5d5]" />
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00b5d5]">
                      {c.amenities}
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold text-stone-400 bg-stone-50 px-2.5 py-1 rounded-full border border-stone-100">
                    {roomIncludes.length}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3">
                  {roomIncludes.map((item, idx) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, y: 16, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        type: "spring",
                        stiffness: 160,
                        damping: 18,
                        delay: Math.min(idx * 0.045, 0.35),
                      }}
                      whileHover={{ y: -2 }}
                      className="h-full flex items-center gap-2 sm:gap-2.5 rounded-2xl p-2.5 sm:p-3 bg-[#f9fafb] border border-stone-100 hover:border-[#00b5d5]/35 hover:bg-white hover:shadow-xs transition-all min-w-0"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                      <span className="text-[11.5px] sm:text-xs font-medium text-[#1e325c] leading-snug wrap-break-word min-w-0">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* pravila brony */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, ease: easeOut }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 px-1">
                <div className="w-8 h-0.5 rounded-full bg-[#ff6c02]" />
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1e325c]">
                  {c.rules}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.7, ease: easeOut }}
                  className="bg-white border border-stone-200/60 rounded-[22px] p-5 shadow-[0_6px_24px_rgba(30,50,92,0.04)] space-y-3"
                >
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-stone-100">
                    <div className="w-8 h-8 rounded-xl bg-[#00b5d5]/10 flex items-center justify-center text-[#00b5d5]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-[#1e325c] uppercase tracking-wider text-[11px]">
                      {c.checkIn}
                    </span>
                  </div>
                  <div className="space-y-2.5 text-xs text-stone-600">
                    {checkInLines.map((line, i) => (
                      <p key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <Check className="w-4 h-4 text-[#00b5d5] shrink-0 mt-0.5" />
                        <span>{line.trim()}</span>
                      </p>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.7, delay: 0.08, ease: easeOut }}
                  className="bg-white border border-stone-200/60 rounded-[22px] p-5 shadow-[0_6px_24px_rgba(30,50,92,0.04)] space-y-3"
                >
                  <div className="flex items-center gap-2.5 pb-2.5 border-b border-stone-100">
                    <div className="w-8 h-8 rounded-xl bg-[#ff6c02]/10 flex items-center justify-center text-[#ff6c02]">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-[#1e325c] uppercase tracking-wider text-[11px]">
                      {c.checkOut}
                    </span>
                  </div>
                  <div className="space-y-2.5 text-xs text-stone-600">
                    {checkOutLines.map((line, i) => (
                      <p key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <Check className="w-4 h-4 text-[#ff6c02] shrink-0 mt-0.5" />
                        <span>{line.trim()}</span>
                      </p>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* kartochka broni na pk */}
          <motion.aside
            initial={{ opacity: 0, x: 30, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: easeOut }}
            className="hidden lg:block lg:col-span-5 xl:col-span-4 sticky top-36"
          >
            <div className="bg-white rounded-[26px] p-6 xl:p-7 border border-stone-200/70 shadow-[0_20px_50px_rgba(30,50,92,0.10)] space-y-5">
              <div className="flex items-end justify-between pb-4 border-b border-stone-100">
                <div>
                  <span className="text-[10px] text-stone-400 uppercase font-bold tracking-widest block mb-1">
                    {c.pricePerNight}
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl xl:text-4xl font-extrabold text-[#1e325c] tracking-tight">
                      {priceDisplay}
                    </span>
                    <span className="text-xs text-stone-400 font-medium">/ {c.night}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 rounded-full px-2.5 py-1 text-xs font-bold text-amber-600">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-stone-600">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-100/80 text-emerald-800 font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{c.bestRate}</span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-sky-50/70 border border-sky-100/80 text-[#1e325c] font-medium">
                  <Clock className="w-4 h-4 text-[#00b5d5] shrink-0" />
                  <span>{c.freeCancel}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {bookingEnabled ? (
                  <motion.button
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleBookingRedirect}
                    className="relative w-full inline-flex items-center justify-center gap-2 bg-linear-to-r from-[#ff6c02] to-[#e55f00] hover:from-[#f26400] hover:to-[#d45500] text-white text-xs font-bold uppercase tracking-widest py-4 rounded-2xl shadow-[0_10px_24px_-4px_rgba(255,108,2,0.45)] transition-all cursor-pointer"
                  >
                    <SnowCap />
                    <CalendarCheck className="w-4 h-4" />
                    <span>{c.book}</span>
                  </motion.button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 bg-stone-100 text-stone-400 border border-stone-200 text-xs font-bold uppercase tracking-widest py-4 rounded-2xl cursor-not-allowed"
                  >
                    <Lock className="w-4 h-4" />
                    <span>{c.bookingClosed}</span>
                  </button>
                )}

                <motion.a
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  href="tel:+994502233285"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#f4f7fa] hover:bg-[#e9eff5] text-[#1e325c] text-xs font-semibold py-3.5 rounded-2xl border border-[#1e325c]/8 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#00b5d5]" />
                  <span>{c.callUs} · (+994) 50 223 32 85</span>
                </motion.a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* nijnyaya panel na telefone */}
      <AnimatePresence>
        {!inModal && showStickyBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-3 z-40 lg:hidden bg-white/95 backdrop-blur-xl border border-stone-200/80 shadow-[0_16px_40px_rgba(30,50,92,0.20)] rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2.5"
          >
            <div className="min-w-0">
              <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400 block truncate">
                {c.pricePerNight}
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg sm:text-xl font-extrabold text-[#1e325c]">{priceDisplay}</span>
                <span className="text-[11px] text-stone-400">/ {c.night}</span>
              </div>
            </div>
            {bookingEnabled ? (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleBookingRedirect}
                className="inline-flex items-center justify-center gap-1.5 bg-linear-to-r from-[#ff6c02] to-[#e55f00] text-white text-[11px] font-bold uppercase tracking-wider px-4 sm:px-5 py-3 rounded-xl shadow-md shadow-[#ff6c02]/30 cursor-pointer shrink-0"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>{c.book}</span>
              </motion.button>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-1.5 bg-stone-100 text-stone-400 border border-stone-200 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider px-3.5 py-3 rounded-xl cursor-not-allowed shrink-0"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{c.bookingClosed}</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* bolshoye foto */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-120 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-4/3 sm:aspect-16/10 rounded-2xl overflow-hidden"
            >
              <AnimatePresence initial={false} custom={imgDir} mode="popLayout">
                <motion.div
                  key={activeImg}
                  custom={imgDir}
                  initial={{ opacity: 0, x: imgDir > 0 ? 60 : -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: imgDir > 0 ? -60 : 60 }}
                  transition={{ duration: 0.35, ease: easeOut }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[activeImg] || "/AF-aqua.jpg"}
                    alt={roomTitle}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold tabular-nums">
                  {activeImg + 1} / {images.length}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
