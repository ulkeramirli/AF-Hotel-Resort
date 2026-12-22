'use client';
import { motion, Variants } from 'framer-motion';
import { ReactNode, forwardRef } from 'react';

export type AnimationType =
  | 'fadeUp'
  | 'fadeDown'
  | 'blurUp'
  | 'slideLeft'
  | 'slideRight'
  | 'zoomIn'
  | 'flipUp'
  | 'dropIn'
  | 'revealClip'
  | 'none';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  type?: AnimationType;
  once?: boolean;
  amount?: number | 'some' | 'all';
}

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const getVariants = (
  type: AnimationType,
  direction: string,
  duration?: number
): Variants => {
  switch (type) {
    case 'blurUp':
      return {
        hidden: {
          opacity: 0,
          y: 26,
          scale: 0.97,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { ease: easeOut, duration: duration ?? 0.65 },
        },
      };
    case 'zoomIn':
      return {
        hidden: { opacity: 0, scale: 0.93, y: 20 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { ease: easeOut, duration: duration ?? 0.6 },
        },
      };
    case 'flipUp':
      return {
        hidden: {
          opacity: 0,
          y: 30,
          scale: 0.96,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { ease: easeOut, duration: duration ?? 0.65 },
        },
      };
    case 'dropIn':
      return {
        hidden: { opacity: 0, y: -28, scale: 0.94 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            type: 'spring',
            stiffness: 120,
            damping: 20,
            mass: 0.75,
          },
        },
      };
    case 'slideLeft':
      return {
        hidden: { opacity: 0, x: 56, scale: 0.98 },
        visible: {
          opacity: 1,
          x: 0,
          scale: 1,
          transition: { duration: duration ?? 0.9, ease: easeOut },
        },
      };
    case 'slideRight':
      return {
        hidden: { opacity: 0, x: -56, scale: 0.98 },
        visible: {
          opacity: 1,
          x: 0,
          scale: 1,
          transition: { duration: duration ?? 0.9, ease: easeOut },
        },
      };
    case 'revealClip':
      return {
        hidden: {
          opacity: 0,
          y: 32,
          scale: 0.95,
        },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: duration ?? 0.9, ease: easeOut },
        },
      };
    case 'fadeDown':
      return {
        hidden: { opacity: 0, y: -32, scale: 0.97 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { ease: easeOut, duration: duration ?? 0.8 },
        },
      };
    case 'none':
      return {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: duration ?? 0.7, ease: easeOut },
        },
      };
    default:
      return {
        hidden: {
          opacity: 0,
          y: direction === 'up' ? 42 : direction === 'down' ? -42 : 0,
          x: direction === 'left' ? 48 : direction === 'right' ? -48 : 0,
          scale: 0.965,
        },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: { ease: easeOut, duration: duration ?? 0.85 },
        },
      };
  }
};

const ScrollReveal = forwardRef<HTMLDivElement, ScrollRevealProps>(
  (
    {
      children,
      className = '',
      direction = 'up',
      delay = 0,
      duration,
      type = 'fadeUp',
      once = true,
      amount = 'some',
    },
    ref
  ) => {
    const baseVariants = getVariants(type, direction, duration);

    const variants: Variants = {
      hidden: baseVariants.hidden,
      visible: {
        ...(baseVariants.visible as object),
        transition: {
          ...((baseVariants.visible as { transition?: Record<string, unknown> }).transition || {}),
          delay,
        },
      },
    };

    return (
      <motion.div
        ref={ref}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }
);

ScrollReveal.displayName = 'ScrollReveal';
export default ScrollReveal;
