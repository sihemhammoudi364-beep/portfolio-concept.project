"use client";

interface WaveDividerProps {
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
  className?: string;
}

export default function WaveDivider({
  fromColor = "#0f0f1e",
  toColor = "#1a1a2e",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-16 md:h-20"
      >
        <path
          d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
          fill={toColor}
        />
        <path
          d="M0,55 C360,20 720,70 1080,35 C1260,18 1380,50 1440,55 L1440,80 L0,80 Z"
          fill={toColor}
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
