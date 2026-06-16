import { useMemo } from "react";
import { motion } from "framer-motion";

const EMOJIS = ["💕", "💖", "💗", "🌸", "💞", "🤍", "💝"];

type Props = {
  count?: number;
};

/** Decorative drifting hearts that float up the screen. Purely ambient. */
export default function FloatingHearts({ count = 16 }: Props) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 30,
        delay: Math.random() * 8,
        duration: 9 + Math.random() * 9,
        drift: (Math.random() - 0.5) * 80,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        opacity: 0.35 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div aria-hidden="true" style={wrap}>
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          initial={{ y: "105vh", x: 0, opacity: 0 }}
          animate={{
            y: "-15vh",
            x: [0, h.drift, 0],
            opacity: [0, h.opacity, h.opacity, 0],
            rotate: [0, h.drift > 0 ? 18 : -18, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            fontSize: h.size,
            userSelect: "none",
            filter: "drop-shadow(0 3px 5px rgba(190,24,93,0.18))",
          }}
        >
          {h.emoji}
        </motion.span>
      ))}
    </div>
  );
}

const wrap: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  zIndex: 1,
  pointerEvents: "none",
  overflow: "hidden",
};
