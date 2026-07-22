"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Petal {
  id: number;
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
  opacity: number;
}

const petals: Petal[] = [
  { id: 1, top: "8%",  left: "5%",  size: 48, duration: 7,  delay: 0,   rotate: 15,  opacity: 0.18 },
  { id: 2, top: "20%", left: "88%", size: 64, duration: 9,  delay: 1.5, rotate: -20, opacity: 0.14 },
  { id: 3, top: "55%", left: "3%",  size: 36, duration: 8,  delay: 0.8, rotate: 30,  opacity: 0.12 },
  { id: 4, top: "70%", left: "92%", size: 52, duration: 10, delay: 2,   rotate: -10, opacity: 0.16 },
  { id: 5, top: "38%", left: "50%", size: 28, duration: 6,  delay: 3,   rotate: 45,  opacity: 0.10 },
  { id: 6, top: "85%", left: "20%", size: 44, duration: 11, delay: 0.5, rotate: -35, opacity: 0.13 },
  { id: 7, top: "12%", left: "65%", size: 32, duration: 7.5,delay: 2.5, rotate: 20,  opacity: 0.11 },
];

function FlowerSVG({ size, color = "#FF1493" }: { size: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="27"
          rx="12"
          ry="22"
          fill={color}
          style={{ transformOrigin: "50px 50px", transform: `rotate(${deg}deg)` }}
        />
      ))}
      <circle cx="50" cy="50" r="12" fill="#8B5CF6" />
    </svg>
  );
}

export default function FloatingFlowers({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {petals.map((p) =>
        reduced ? (
          <div
            key={p.id}
            style={{
              position: "absolute",
              top: p.top,
              left: p.left,
              opacity: p.opacity,
              transform: `rotate(${p.rotate}deg)`,
            }}
          >
            <FlowerSVG size={p.size} />
          </div>
        ) : (
          <motion.div
            key={p.id}
            style={{
              position: "absolute",
              top: p.top,
              left: p.left,
              opacity: p.opacity,
              rotate: p.rotate,
            }}
            animate={{
              y: ["0%", "-20%", "5%", "0%"],
              rotate: [p.rotate, p.rotate + 12, p.rotate - 8, p.rotate],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FlowerSVG size={p.size} />
          </motion.div>
        )
      )}
    </div>
  );
}
