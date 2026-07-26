"use client";

import { motion } from "framer-motion";

// A running-stitch thread that wanders between wardrobe "nodes" (garment icons)
// and knots into a small cluster — literalizing "a wardrobe that thinks for itself"
// as thread becoming neurons. Colors are drawn entirely from CSS vars / gradient tokens.

const nodes = [
  { x: 60, y: 90, icon: "shirt" },
  { x: 220, y: 40, icon: "pants" },
  { x: 380, y: 120, icon: "shoe" },
  { x: 520, y: 50, icon: "jacket" },
  { x: 300, y: 210, icon: "brain" },
  { x: 120, y: 220, icon: "dot" },
  { x: 460, y: 230, icon: "dot" },
];

const path =
  "M60,90 C120,40 180,140 220,40 C260,-40 340,180 380,120 C410,70 460,10 520,50 C560,80 380,160 300,210 C240,250 160,190 120,220 C90,242 200,270 300,210 C380,165 420,260 460,230";

export function StitchMotif({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 580 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="stitchGradient" x1="0" y1="0" x2="580" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      <motion.path
        d={path}
        stroke="url(#stitchGradient)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="6 7"
        opacity={0.55}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {nodes.map((n, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.12, ease: "easeOut" }}
        >
          <circle
            cx={n.x}
            cy={n.y}
            r={n.icon === "brain" ? 20 : n.icon === "dot" ? 3 : 12}
            fill={n.icon === "brain" ? "url(#stitchGradient)" : "hsl(var(--card))"}
            stroke={n.icon === "dot" ? "none" : "url(#stitchGradient)"}
            strokeWidth="1.5"
          />
        </motion.g>
      ))}
    </svg>
  );
}
