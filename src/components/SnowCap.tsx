"use client";

import { useId } from "react";

interface SnowCapProps {
  compact?: boolean;
}

// pushistiy sneq sverxu knopki
export default function SnowCap({ compact = false }: SnowCapProps) {
  const id = useId();
  const gradL = `${id}-l`;
  const gradM = `${id}-m`;
  const gradR = `${id}-r`;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-20 flex items-start justify-between ${
        compact ? "-top-[6px] px-1.5" : "-top-[8px] px-2"
      }`}
    >
      {/* levaya shapka sneqa */}
      <svg
        viewBox="0 0 64 26"
        className={`shrink-0 drop-shadow-[0_2px_2px_rgba(15,23,42,0.16)] ${
          compact ? "w-11 h-[15px]" : "w-16 h-[20px]"
        }`}
      >
        <defs>
          <linearGradient id={gradL} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <path
          d="M2,13 C2,5 12,1 24,2 C33,3 41,6 52,5 C58,4.5 62,6 64,8 L64,12 C56,12 50,15 44,13 C38,11 33,17 26,18 C19,19 16,13 11,16 C6,19 2,17 2,13 Z"
          fill={`url(#${gradL})`}
          stroke="#cbd5e1"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <ellipse cx="18" cy="7" rx="8" ry="2.2" fill="#ffffff" opacity="0.95" />
      </svg>

      {/* srednyaya polosa sneqa */}
      <svg
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
        className={`flex-1 min-w-0 -mx-2 drop-shadow-[0_2px_2px_rgba(15,23,42,0.14)] ${
          compact ? "h-[13px] mt-[1px]" : "h-[16px] mt-[2px]"
        }`}
      >
        <defs>
          <linearGradient id={gradM} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <path
          d="M0,5 C18,1 36,6 54,2.5 C72,-0.5 86,5 100,4.5 L100,12 C86,13 76,17 62,13.5 C48,10 36,16.5 22,13 C12,11 6,12 0,12 Z"
          fill={`url(#${gradM})`}
          stroke="#cbd5e1"
          strokeOpacity="0.45"
          strokeWidth="0.7"
        />
      </svg>

      {/* pravaya shapka sneqa */}
      <svg
        viewBox="0 0 64 26"
        className={`shrink-0 drop-shadow-[0_2px_2px_rgba(15,23,42,0.16)] ${
          compact ? "w-11 h-[15px]" : "w-16 h-[20px]"
        }`}
      >
        <defs>
          <linearGradient id={gradR} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="70%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
        </defs>
        <path
          d="M0,8 C4,5 10,4.5 18,5.5 C28,7 36,2 47,2.5 C56,3 62,7 62,13 C62,18 56,21 52,17 C48,13 44,18 37,19 C30,20 26,13 18,14 C11,15 6,12 0,12 Z"
          fill={`url(#${gradR})`}
          stroke="#cbd5e1"
          strokeOpacity="0.55"
          strokeWidth="0.9"
        />
        <ellipse cx="45" cy="7.5" rx="7.5" ry="2.2" fill="#ffffff" opacity="0.95" />
      </svg>
    </span>
  );
}
