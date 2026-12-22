'use client';
import { motion } from 'framer-motion';
import React from 'react';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  center?: boolean;
  centerMobile?: boolean;
}

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function TextReveal({
  text,
  className = '',
  delay = 0,
  center = false,
  centerMobile = false,
}: TextRevealProps) {
  const words = text.split(' ').filter(Boolean);
  const alignClass = center
    ? 'justify-center'
    : centerMobile
    ? 'justify-center lg:justify-start'
    : 'justify-start';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: 0.06,
          },
        },
      }}
      className={`flex flex-wrap ${alignClass} ${className}`}
    >
      {words.map((word, index) => {
        if (word === '<br>' || word === '<br/>' || word === '<br />') {
          return <div key={index} className="w-full h-0" />;
        }
        return (
          <span
            key={index}
            className="inline-block overflow-hidden align-top pb-[0.12em] mb-[-0.04em]"
            style={{ paddingRight: '0.26em' }}
          >
            <motion.span
              variants={{
                hidden: { opacity: 0, y: '115%', rotate: 2.2 },
                visible: {
                  opacity: 1,
                  y: '0%',
                  rotate: 0,
                  transition: {
                    ease: easeOut,
                    duration: 0.85,
                  },
                },
              }}
              style={{ transformOrigin: 'left bottom' }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </motion.div>
  );
}
