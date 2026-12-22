'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import TextReveal from "./TextReveal";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imagePath: string;
  variant?: 'rooms' | 'aquapark' | 'wonderland' | 'restoran' | 'about' | 'contacts' | 'default';
  containImage?: boolean;
}

const gradients: Record<string, string> = {
  rooms:     'from-stone-900/45 via-stone-900/15 to-transparent',
  aquapark:  'from-stone-900/45 via-stone-900/15 to-transparent',
  wonderland:'from-stone-900/45 via-stone-900/15 to-transparent',
  restoran:  'from-stone-900/45 via-stone-900/15 to-transparent',
  about:     'from-stone-900/45 via-stone-900/15 to-transparent',
  contacts:  'from-stone-900/45 via-stone-900/15 to-transparent',
  default:   'from-stone-900/45 via-stone-900/15 to-transparent',
};

const accentColors: Record<string, string> = {
  rooms:     'text-[#b7d1ea] border-[#b7d1ea]/50 bg-[#b7d1ea]',
  aquapark:  'text-cyan-300 border-cyan-300/50 bg-cyan-300',
  wonderland:'text-purple-300 border-purple-300/50 bg-purple-300',
  restoran:  'text-amber-300 border-amber-300/50 bg-amber-300',
  about:     'text-[#b7d1ea] border-[#b7d1ea]/50 bg-[#b7d1ea]',
  contacts:  'text-[#b7d1ea] border-[#b7d1ea]/50 bg-[#b7d1ea]',
  default:   'text-[#b7d1ea] border-[#b7d1ea]/50 bg-[#b7d1ea]',
};

const decorativeElements: Record<string, React.ReactNode> = {
  rooms: (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6, duration: 1.2 }}
      className="absolute right-12 bottom-12 hidden lg:flex flex-col items-end gap-1"
    >
      <div className="text-white/20 text-[80px] font-serif leading-none select-none">★</div>
    </motion.div>
  ),
  aquapark: (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      className="absolute inset-0 pointer-events-none"
    >
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -15, 0], opacity: [0.15, 0.4, 0.15] }}
          transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
          className="absolute w-2 h-2 rounded-full bg-cyan-300/30"
          style={{ left: `${15 + i * 14}%`, bottom: `${20 + (i % 3) * 15}%` }}
        />
      ))}
    </motion.div>
  ),
  wonderland: (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
      className="absolute top-1/2 right-16 -translate-y-1/2 text-6xl select-none pointer-events-none hidden lg:block"
    >
      <motion.span
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="block"
      >🎡</motion.span>
    </motion.div>
  ),
  restoran: (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 }}
      className="absolute top-1/2 right-16 -translate-y-1/2 hidden lg:block pointer-events-none"
    >
      <div className="w-20 h-20 rounded-full border border-amber-300/30 flex items-center justify-center">
        <div className="text-4xl select-none">🍽️</div>
      </div>
    </motion.div>
  ),
  default: null,
};

export default function PageHero({ title, subtitle, imagePath, variant = 'default', containImage = false, imageClassName = "object-cover object-center" }: PageHeroProps & { imageClassName?: string }) {
  const grad = gradients[variant] || gradients.default;
  const accent = accentColors[variant] || accentColors.default;
  const deco = decorativeElements[variant] || null;
  return (
    <div className="relative w-full h-[65vh] md:h-[55vh] lg:h-[60vh] min-h-[400px] flex items-end justify-start overflow-hidden bg-stone-900">
      <div className="absolute inset-0 w-full h-full">
        <motion.div
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full relative"
        >
          {containImage ? (
            <>
              {/* razmitiy fon */}
              <div className="absolute inset-0 overflow-hidden">
                <Image src={imagePath} alt="Background" fill priority sizes="100vw" className="object-cover blur-2xl opacity-70 scale-125" />
                <div className="absolute inset-0 bg-stone-200/50" />
              </div>
              {/* osnovnoye foto */}
              <Image src={imagePath} alt={title} fill priority sizes="100vw" className="relative z-10 object-contain object-center drop-shadow-xl" />
            </>
          ) : (
            <Image
              src={imagePath}
              alt={title}
              fill
              priority
              sizes="100vw"
              className={imageClassName}
            />
          )}
        </motion.div>

        <div className="absolute inset-0 bg-stone-900/15" />
        <div className={`absolute inset-0 bg-linear-to-r ${grad}`} />
        <div className="absolute inset-0 bg-linear-to-t from-stone-900/60 via-stone-900/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_60%,rgba(0,0,0,0.2)_100%)]" />
      </div>

      {deco}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 pb-10 md:pb-16 pt-24">
        {subtitle && (
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className={`flex items-center gap-3 mb-5`}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ originX: 0 }}
              className={`w-10 h-px border-t ${accent}`}
            />
            <span className={`text-[11px] md:text-xs font-bold uppercase tracking-[0.35em] drop-shadow-md py-1 leading-normal ${accent.split(' ')[0]}`}>
              {subtitle}
            </span>
          </motion.div>
        )}

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white drop-shadow-2xl tracking-tight leading-none max-w-3xl">
          <TextReveal key={title} text={title} delay={0.1} />
        </h1>

        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.6 }}
          className={`mt-6 w-16 h-0.5 ${accent.split(' ')[0].replace('text-', 'bg-')}`}
        />
      </div>
    </div>
  );
}
