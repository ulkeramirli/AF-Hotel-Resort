"use client";

const PALETTE = [
  {
    bg: "radial-gradient(circle at 35% 30%, #fffbeb 0%, #fcd34d 45%, #d97706 100%)",
    shadow: "0 2px 12px 2px rgba(251, 191, 36, 0.72), 0 0 4px rgba(254, 243, 199, 0.9)",
  },
  {
    bg: "radial-gradient(circle at 35% 30%, #ffe4e6 0%, #fb7185 45%, #e11d48 100%)",
    shadow: "0 2px 12px 2px rgba(244, 63, 94, 0.65), 0 0 4px rgba(255, 228, 230, 0.85)",
  },
  {
    bg: "radial-gradient(circle at 35% 30%, #f0f9ff 0%, #7dd3fc 45%, #0284c7 100%)",
    shadow: "0 2px 12px 2px rgba(56, 189, 248, 0.68), 0 0 4px rgba(224, 242, 254, 0.9)",
  },
  {
    bg: "radial-gradient(circle at 35% 30%, #fffbeb 0%, #fef08a 45%, #eab308 100%)",
    shadow: "0 2px 13px 2px rgba(250, 204, 21, 0.72), 0 0 4px rgba(255, 251, 235, 0.95)",
  },
  {
    bg: "radial-gradient(circle at 35% 30%, #d1fae5 0%, #34d399 45%, #059669 100%)",
    shadow: "0 2px 12px 2px rgba(16, 185, 129, 0.62), 0 0 4px rgba(209, 250, 229, 0.85)",
  },
];

interface BulbPoint {
  leftPct: number;
  topPx: number;
  tilt: number;
  bg: string;
  shadow: string;
  delay: string;
  duration: string;
}

// raschet poziciy lampochek po duqe
function buildBulbs(swoops: number, perSwoop: number, sagPx: number): BulbPoint[] {
  const list: BulbPoint[] = [];
  let idx = 0;

  for (let s = 0; s < swoops; s++) {
    for (let k = 1; k <= perSwoop; k++) {
      const t = k / (perSwoop + 1);
      const leftPct = +(((s + t) / swoops) * 100).toFixed(2);
      // kvadratichnaya duqa: y(t) = 2 + 2*(sag - 2)*t*(1-t)
      const topPx = +(2 + 2 * (sagPx - 2) * t * (1 - t)).toFixed(1);
      const tilt = +((0.5 - t) * 18).toFixed(1);
      const p = PALETTE[idx % PALETTE.length];

      list.push({
        leftPct,
        topPx,
        tilt,
        bg: p.bg,
        shadow: p.shadow,
        delay: `${((idx * 0.31) % 2.1).toFixed(2)}s`,
        duration: `${(2.1 + (idx % 3) * 0.45).toFixed(2)}s`,
      });
      idx++;
    }
  }
  return list;
}

const DESKTOP_BULBS = buildBulbs(6, 5, 26);
const MOBILE_BULBS = buildBulbs(3, 4, 25);

function BulbItem({ b }: { b: BulbPoint }) {
  return (
    <span
      className="absolute flex flex-col items-center -translate-x-1/2"
      style={{
        left: `${b.leftPct}%`,
        top: `${b.topPx}px`,
        transform: `translateX(-50%) rotate(${b.tilt}deg)`,
        transformOrigin: "top center",
      }}
    >
      {/* patron */}
      <span className="w-[5px] h-[4px] rounded-t-[2px] bg-linear-to-b from-amber-300 via-amber-500 to-amber-800 shadow-xs" />
      {/* lampochka */}
      <span
        className="relative w-[9px] h-[13px] rounded-b-full rounded-t-[45%] ny-bulb"
        style={{
          background: b.bg,
          boxShadow: b.shadow,
          animationDelay: b.delay,
          animationDuration: b.duration,
        }}
      >
        <span className="absolute top-[2px] left-[2px] w-[2.5px] h-[4.5px] rounded-full bg-white/80" />
      </span>
    </span>
  );
}

// qirlyanda snizu xedera
export default function NewYearLights() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-5 right-5 -bottom-[28px] h-[28px] overflow-visible z-20"
    >
      {/* provod na pk */}
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="hidden sm:block w-full h-[28px] overflow-visible"
      >
        <path
          d="M0,2 Q100,26 200,2 Q300,26 400,2 Q500,26 600,2 Q700,26 800,2 Q900,26 1000,2 Q1100,26 1200,2"
          fill="none"
          stroke="rgba(30, 50, 92, 0.32)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* provod na telefone */}
      <svg
        viewBox="0 0 400 28"
        preserveAspectRatio="none"
        className="block sm:hidden w-full h-[28px] overflow-visible"
      >
        <path
          d="M0,2 Q66.7,25 133.3,2 Q200,25 266.7,2 Q333.3,25 400,2"
          fill="none"
          stroke="rgba(30, 50, 92, 0.34)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* lampochki na pk */}
      <div className="hidden sm:block absolute inset-0">
        {DESKTOP_BULBS.map((b, i) => (
          <BulbItem key={i} b={b} />
        ))}
      </div>

      {/* lampochki na telefone */}
      <div className="block sm:hidden absolute inset-0">
        {MOBILE_BULBS.map((b, i) => (
          <BulbItem key={i} b={b} />
        ))}
      </div>
    </div>
  );
}
