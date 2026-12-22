"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings } from "@/contexts/SettingsContext";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User,
  LogOut,
  Phone,
  Heart,
  BookOpen,
  ChevronDown,
  CalendarCheck,
  Globe,
  Check,
  Lock,
} from "lucide-react";
import { getFavorites } from "@/lib/favorites";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useCurrency } from "@/contexts/CurrencyContext";
import SnowCap from "./SnowCap";
import NewYearLights from "./NewYearLights";

type LangType = "az" | "en" | "ru";

type AuthUser = {
  name?: string;
  email?: string;
};

const LANGUAGES: { code: LangType; label: string }[] = [
  { code: "az", label: "Azərbaycan" },
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" },
];
const CURRENCIES = ["AZN", "USD", "EUR"] as const;
const SECTION_IDS = [
  "about",
  "rooms",
  "aquapark",
  "wonderland",
  "restoran",
  "reviews",
  "contacts",
];

export default function Header() {
  const [langOpen, setLangOpen] = useState(false);
  const [currOpen, setCurrOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [scrolled, setScrolled] = useState(false);
  const [favCount, setFavCount] = useState(0);

  const { user, signOut } = useAuth();
  const currentUser = user as AuthUser | null;
  const { language, setLanguage, t } = useLanguage();
  const currentLang: LangType = language || "az";
  const { currency, setCurrency } = useCurrency();
  const { settings } = useSettings();
  const bookingEnabled = settings?.bookingEnabled !== false;
  const bookingClosedLabel =
    currentLang === "ru"
      ? "Бронь закрыта"
      : currentLang === "en"
      ? "Booking closed"
      : "Bron bağlıdır";

  const langRef = useRef<HTMLDivElement>(null);
  const currRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          setScrolled((prev) => {
            const isScrolled = y > 24;
            return prev === isScrolled ? prev : isScrolled;
          });

          if (pathname === "/") {
            if (y < 260) {
              setActiveSection("");
            } else {
              let current = "";
              for (const id of SECTION_IDS) {
                const el = document.getElementById(id);
                if (el) {
                  const rect = el.getBoundingClientRect();
                  if (rect.top <= 160) {
                    current = `/${id}`;
                  }
                }
              }
              setActiveSection(current);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const updateCount = () => {
      if (typeof window !== "undefined") {
        setFavCount(getFavorites().length);
      }
    };

    updateCount();

    window.addEventListener("storage", updateCount);
    window.addEventListener("favoritesChanged", updateCount);
    window.addEventListener("favoritesUpdated", updateCount);
    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("favoritesChanged", updateCount);
      window.removeEventListener("favoritesUpdated", updateCount);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (langRef.current && !langRef.current.contains(target))
        setLangOpen(false);
      if (currRef.current && !currRef.current.contains(target))
        setCurrOpen(false);
      if (menuRef.current && !menuRef.current.contains(target))
        setMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLangOpen(false);
        setCurrOpen(false);
        setMenuOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  // ne pokazivayem xeder v adminke i avtorizacii
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/auth") ||
    pathname.startsWith("/login")
  ) {
    return null;
  }

  const displayPhone = t.header?.phone || "(+994) 50 223 32 85";
  const telHref = `tel:${displayPhone.replace(/[^+\d]/g, "")}`;

  const handleNavClick = () => {
    setMobileNavOpen(false);
  };

  const navLinks = [
    {
      id: "/about",
      href: isDesktop ? "/#about" : "/about",
      label: t.nav.about,
    },
    {
      id: "/rooms",
      href: isDesktop ? "/#rooms" : "/rooms",
      label: t.nav.rooms,
    },
    {
      id: "/aquapark",
      href: isDesktop ? "/#aquapark" : "/aquapark",
      label: t.nav.aquapark,
    },
    {
      id: "/wonderland",
      href: isDesktop ? "/#wonderland" : "/wonderland",
      label: t.nav.wonderland,
    },
    {
      id: "/restoran",
      href: isDesktop ? "/#restoran" : "/restoran",
      label: t.nav.restoran,
    },
    {
      id: "/reviews",
      href: isDesktop ? "/#reviews" : "/reviews",
      label: t.nav.reviews,
    },
    {
      id: "/contacts",
      href: isDesktop ? "/#contacts" : "/contacts",
      label: t.nav.contacts,
    },
  ];

  const mobileNavLinks = [
    { id: "/", href: "/", label: t.nav.home },
    ...navLinks,
  ];

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300 px-2.5 sm:px-5 lg:px-4 ${
          scrolled ? "pt-2.5 sm:pt-3" : "pt-3.5 sm:pt-4"
        }`}
      >
        <div
          className={`relative pointer-events-auto w-full max-w-316 mx-auto rounded-[20px] lg:rounded-3xl transition-all duration-300 pl-2.5 pr-2 sm:pl-5 sm:pr-3.5 lg:pl-5 lg:pr-4 h-16 sm:h-18 lg:h-19.5 flex items-center justify-between gap-1.5 sm:gap-2 xl:gap-3 ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl ring-1 ring-[#1e325c]/10 shadow-[0_14px_40px_-8px_rgba(30,50,92,0.16),0_2px_8px_-2px_rgba(30,50,92,0.06)]"
              : "bg-white/95 backdrop-blur-md ring-1 ring-[#1e325c]/8 shadow-[0_10px_34px_-6px_rgba(30,50,92,0.11),0_2px_6px_-2px_rgba(30,50,92,0.04)]"
          }`}
        >
          <NewYearLights />
          {/* loqo */}
          <Link
            href="/"
            onClick={handleNavClick}
            aria-label="AF Hotel & Resort Home"
            className="flex items-center shrink-0 select-none transition-transform duration-200 hover:scale-[1.03]"
          >
            <Image
              src="/loqo-af.png"
              alt="AF Hotel & Resort"
              width={182}
              height={130}
              priority
              className="h-11 min-[380px]:h-13 sm:h-14.5 lg:h-16 w-auto object-contain"
            />
          </Link>

          {/* menyu na pk */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex flex-1 items-center justify-center gap-2.5 xl:gap-5 px-1.5 xl:px-2"
          >
            {navLinks.map((item) => {
              const isActive =
                pathname === "/"
                  ? activeSection === item.id
                  : pathname === item.id || pathname.startsWith(`${item.id}/`);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`group relative py-1.5 text-[12.5px] xl:text-[13.5px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-[#1e325c]"
                      : "text-[#1e325c]/80 hover:text-[#1e325c]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 -bottom-0.5 h-0.5 rounded-full bg-[#00b5d5] transition-all duration-200 ${
                      isActive
                        ? "w-4 opacity-100"
                        : "w-0 opacity-0 group-hover:w-4 group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* pravaya chast */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* yazik, valyuta i akkaunt */}
            <div className="flex items-center h-9.5 lg:h-11 rounded-full bg-[#f4f7fa] ring-1 ring-[#1e325c]/6 px-1 gap-0.5">
              {/* yazik */}
              <div className="relative" ref={langRef}>
                <button
                  type="button"
                  onClick={() => {
                    setLangOpen((prev) => !prev);
                    setCurrOpen(false);
                    setMenuOpen(false);
                  }}
                  aria-label="Select language"
                  className="flex items-center gap-1 h-7.5 lg:h-8.5 px-2 lg:px-2.5 rounded-full text-[11.5px] lg:text-[12px] font-bold text-[#1e325c] hover:bg-white transition-colors duration-200 uppercase cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#00b5d5] shrink-0" />
                  <span>{currentLang}</span>
                  <ChevronDown
                    className={`w-3 h-3 text-[#1e325c]/60 transition-transform duration-200 ${
                      langOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-3 w-36 bg-white ring-1 ring-[#1e325c]/10 rounded-2xl shadow-[0_14px_36px_rgba(30,50,92,0.14)] py-1.5 z-50 overflow-hidden"
                    >
                      {LANGUAGES.map((lng) => (
                        <button
                          key={lng.code}
                          type="button"
                          onClick={() => {
                            setLanguage(lng.code);
                            setLangOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-[12px] font-semibold transition-colors duration-150 cursor-pointer ${
                            currentLang === lng.code
                              ? "text-[#1e325c] bg-[#00b5d5]/10 font-bold"
                              : "text-slate-600 hover:bg-slate-50 hover:text-[#1e325c]"
                          }`}
                        >
                          <span>{lng.label}</span>
                          {currentLang === lng.code && (
                            <Check className="w-3.5 h-3.5 text-[#00b5d5]" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-4 w-px bg-[#1e325c]/12" />

              {/* valyuta */}
              <div className="relative" ref={currRef}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrOpen((prev) => !prev);
                    setLangOpen(false);
                    setMenuOpen(false);
                  }}
                  aria-label="Select currency"
                  className="flex items-center gap-0.5 h-7.5 lg:h-8.5 px-2 rounded-full text-[11.5px] lg:text-[12px] font-bold text-[#1e325c] hover:bg-white transition-colors duration-200 cursor-pointer"
                >
                  <span className="hidden sm:inline">{currency}</span>
                  <span className="sm:hidden">
                    {currency === "AZN" ? "₼" : currency === "EUR" ? "€" : "$"}
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 text-[#1e325c]/60 transition-transform duration-200 ${
                      currOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {currOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-3 w-24 bg-white ring-1 ring-[#1e325c]/10 rounded-2xl shadow-[0_14px_36px_rgba(30,50,92,0.14)] py-1.5 z-50 overflow-hidden"
                    >
                      {CURRENCIES.map((curr) => (
                        <button
                          key={curr}
                          type="button"
                          onClick={() => {
                            setCurrency(curr);
                            setCurrOpen(false);
                          }}
                          className={`w-full flex items-center justify-center px-3 py-2 text-[12px] font-semibold tracking-wider transition-colors duration-150 uppercase cursor-pointer ${
                            currency === curr
                              ? "text-[#1e325c] bg-[#00b5d5]/10 font-bold"
                              : "text-slate-600 hover:bg-slate-50 hover:text-[#1e325c]"
                          }`}
                        >
                          {curr}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="h-4 w-px bg-[#1e325c]/12" />

              {/* akkaunt */}
              <div className="relative" ref={menuRef}>
                {user ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen((prev) => !prev);
                        setCurrOpen(false);
                        setLangOpen(false);
                      }}
                      title={
                        currentUser?.name ||
                        currentUser?.email ||
                        t.nav.myAccount
                      }
                      aria-label={t.nav.myAccount}
                      className="relative flex items-center justify-center h-7.5 w-7.5 lg:h-8.5 lg:w-8.5 rounded-full text-[#1e325c] hover:bg-white transition-colors duration-200 cursor-pointer"
                    >
                      <User className="w-4 h-4 shrink-0" />
                      {favCount > 0 && (
                        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#ff6c02] ring-2 ring-[#f4f7fa]" />
                      )}
                    </button>

                    <AnimatePresence>
                      {menuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-3 w-56 bg-white rounded-2xl ring-1 ring-[#1e325c]/10 shadow-[0_16px_42px_rgba(30,50,92,0.16)] py-1.5 z-50 overflow-hidden"
                        >
                          <div className="px-4 py-2.5 bg-slate-50/80 border-b border-slate-100">
                            <p className="text-xs font-bold text-[#1e325c] truncate">
                              {currentUser?.name}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">
                              {currentUser?.email}
                            </p>
                          </div>

                          <div className="py-1">
                            <Link
                              href="/account"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1e325c] transition-colors font-medium"
                            >
                              <User className="w-3.5 h-3.5 text-[#00b5d5]" />
                              {t.nav.myAccount}
                            </Link>

                            <Link
                              href="/account?tab=bookings"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1e325c] transition-colors font-medium"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-[#00b5d5]" />
                              {t.nav.myBookings}
                            </Link>

                            <Link
                              href="/account?tab=favorites"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#1e325c] transition-colors font-medium"
                            >
                              <Heart className="w-3.5 h-3.5 text-[#00b5d5]" />
                              <span>{t.nav.favorites}</span>
                              {favCount > 0 && (
                                <span className="ml-auto text-[10px] bg-rose-100 text-rose-600 px-1.5 py-0.5 rounded-full font-bold">
                                  {favCount}
                                </span>
                              )}
                            </Link>

                            <div className="my-1 border-t border-slate-100" />

                            <button
                              type="button"
                              onClick={() => {
                                signOut();
                                setMenuOpen(false);
                              }}
                              className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 transition-colors font-semibold text-left cursor-pointer"
                            >
                              <LogOut className="w-3.5 h-3.5" />
                              {t.nav.logout}
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    href="/auth/sign-in"
                    title={t.nav.login}
                    aria-label={t.nav.login}
                    className="flex items-center justify-center h-7.5 w-7.5 lg:h-8.5 lg:w-8.5 rounded-full text-[#1e325c]/80 hover:text-[#1e325c] hover:bg-white transition-colors duration-200"
                  >
                    <User className="w-4 h-4 shrink-0" />
                  </Link>
                )}
              </div>
            </div>

            {/* telefon */}
            <a
              href={telHref}
              title={displayPhone}
              className="hidden lg:inline-flex items-center justify-center gap-1.5 h-11 w-11 xl:w-auto xl:px-3.5 rounded-full bg-[#f4f7fa] hover:bg-[#e9eff5] ring-1 ring-[#1e325c]/6 text-[12.5px] xl:text-[13px] font-semibold text-[#1e325c] tabular-nums transition-all duration-200 whitespace-nowrap"
            >
              <Phone className="w-3.75 h-3.75 text-[#00b5d5] shrink-0" />
              <span className="hidden xl:inline">{displayPhone}</span>
            </a>

            {/* knopka broni */}
            {bookingEnabled ? (
              <Link
                href="/booking"
                className="relative hidden sm:inline-flex items-center justify-center h-9.5 lg:h-11 px-4.5 lg:px-5 rounded-full bg-linear-to-r from-[#ff6c02] to-[#e55f00] hover:from-[#f26400] hover:to-[#d45500] text-white text-[12.5px] lg:text-[13px] font-semibold tracking-[0.01em] shadow-[0_6px_18px_-3px_rgba(229,95,0,0.40)] hover:shadow-[0_8px_22px_-3px_rgba(229,95,0,0.52)] hover:-translate-y-px active:translate-y-0 transition-all duration-200 whitespace-nowrap"
              >
                <SnowCap compact />
                <span>{t.nav.book}</span>
              </Link>
            ) : (
              <span
                className="hidden sm:inline-flex items-center justify-center gap-1.5 h-9.5 lg:h-11 px-4 lg:px-4.5 rounded-full bg-stone-100 text-stone-400 border border-stone-200/80 text-[12px] lg:text-[12.5px] font-semibold whitespace-nowrap cursor-not-allowed select-none"
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{bookingClosedLabel}</span>
              </span>
            )}

            {/* qamburger knopka */}
            <motion.button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileNavOpen}
              whileTap={{ scale: 0.88 }}
              className={`relative flex lg:hidden items-center justify-center w-9.5 h-9.5 rounded-full ring-1 transition-colors duration-300 cursor-pointer ${
                mobileNavOpen
                  ? "bg-[#1e325c] text-white ring-[#1e325c] shadow-[0_6px_18px_rgba(30,50,92,0.28)]"
                  : "bg-[#f4f7fa] hover:bg-[#e9eff5] ring-[#1e325c]/8 text-[#1e325c]"
              }`}
            >
              <div className="w-3.75 h-2.75 relative flex flex-col justify-between items-center">
                <motion.span
                  animate={
                    mobileNavOpen
                      ? { rotate: 45, y: 4.6, width: 13 }
                      : { rotate: 0, y: 0, width: 15 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="block h-[1.75px] rounded-full bg-current origin-center"
                />
                <motion.span
                  animate={
                    mobileNavOpen
                      ? { opacity: 0, scaleX: 0, x: -5 }
                      : { opacity: 1, scaleX: 1, x: 0 }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="block w-2.75 h-[1.75px] rounded-full bg-current self-end"
                />
                <motion.span
                  animate={
                    mobileNavOpen
                      ? { rotate: -45, y: -4.6, width: 13 }
                      : { rotate: 0, y: 0, width: 15 }
                  }
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="block h-[1.75px] rounded-full bg-current origin-center"
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* mobilnoye menyu */}
      <AnimatePresence>
        {mobileNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setMobileNavOpen(false)}
              className="fixed inset-0 bg-[#1e325c]/30 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{
                opacity: 0,
                y: -22,
                scale: 0.94,
                clipPath: "inset(0% 0% 88% 0% round 24px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0% round 24px)",
              }}
              exit={{
                opacity: 0,
                y: -16,
                scale: 0.95,
                clipPath: "inset(0% 0% 85% 0% round 24px)",
              }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "top right" }}
              className="fixed inset-x-3 sm:inset-x-5 top-21.5 sm:top-24 max-h-[calc(100vh-104px)] overflow-y-auto bg-white/98 backdrop-blur-xl rounded-3xl ring-1 ring-[#1e325c]/10 shadow-[0_24px_60px_rgba(30,50,92,0.22)] z-40 lg:hidden flex flex-col justify-between p-5 gap-5 will-change-transform"
            >
              <nav className="flex flex-col divide-y divide-slate-100">
                {mobileNavLinks.map((item, idx) => {
                  const isActive =
                    item.id === "/"
                      ? pathname === "/"
                      : pathname === item.id ||
                        pathname.startsWith(`${item.id}/`);
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.04 + idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleNavClick}
                        className={`py-3 text-[15px] transition-colors flex items-center justify-between ${
                          isActive
                            ? "font-semibold text-[#1e325c]"
                            : "font-medium text-slate-700 hover:text-[#1e325c]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="mobileNavActiveDot"
                            transition={{
                              type: "spring",
                              stiffness: 320,
                              damping: 24,
                            }}
                            className="w-2 h-2 rounded-full bg-[#00b5d5] shadow-[0_0_8px_rgba(0,181,213,0.6)]"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{
                  duration: 0.4,
                  delay: 0.24,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center justify-between pt-1"
              >
                <div className="inline-flex items-center p-1 rounded-full bg-[#f4f7fa] ring-1 ring-[#1e325c]/6 gap-0.5">
                  {LANGUAGES.map((lng) => {
                    const active = currentLang === lng.code;
                    return (
                      <button
                        key={lng.code}
                        type="button"
                        onClick={() => setLanguage(lng.code)}
                        className={`relative h-8 px-3 rounded-full text-xs font-bold uppercase flex items-center justify-center transition-colors cursor-pointer ${
                          active
                            ? "text-[#1e325c]"
                            : "text-[#1e325c]/60 hover:text-[#1e325c]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="mobileLangPill"
                            transition={{
                              type: "spring",
                              stiffness: 340,
                              damping: 26,
                            }}
                            className="absolute inset-0 bg-white rounded-full shadow-xs -z-10"
                          />
                        )}
                        <span className="relative z-10">{lng.code}</span>
                      </button>
                    );
                  })}
                </div>

                {!user && (
                  <motion.div whileTap={{ scale: 0.95 }}>
                    <Link
                      href="/auth/sign-in"
                      onClick={() => setMobileNavOpen(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e325c] hover:text-[#00b5d5] px-3.5 py-2 rounded-full bg-[#f4f7fa]"
                    >
                      <User className="w-3.5 h-3.5" />
                      {t.nav.login}
                    </Link>
                  </motion.div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="space-y-2.5 pt-1"
              >
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={telHref}
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-[#1e325c] py-3 rounded-full bg-[#f4f7fa] hover:bg-[#e9eff5] ring-1 ring-[#1e325c]/6 tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00b5d5]" />
                  <span>{displayPhone}</span>
                </motion.a>
                {bookingEnabled ? (
                  <motion.div whileTap={{ scale: 0.97 }}>
                    <Link
                      href="/booking"
                      onClick={() => setMobileNavOpen(false)}
                      className="relative flex justify-center items-center gap-2 text-sm font-semibold w-full py-3.5 bg-linear-to-r from-[#ff6c02] to-[#e55f00] hover:from-[#f26400] hover:to-[#d45500] text-white rounded-full shadow-[0_6px_18px_-3px_rgba(229,95,0,0.4)] transition-all"
                    >
                      <SnowCap compact />
                      <CalendarCheck className="w-4 h-4" />
                      <span>{t.nav.book}</span>
                    </Link>
                  </motion.div>
                ) : (
                  <div className="flex justify-center items-center gap-2 text-sm font-semibold w-full py-3.5 bg-stone-100 text-stone-400 border border-stone-200 rounded-full cursor-not-allowed">
                    <Lock className="w-4 h-4" />
                    <span>{bookingClosedLabel}</span>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
