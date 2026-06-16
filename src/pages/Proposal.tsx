import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import PageShell from "../components/PageShell";

const MAX_NO = 5;

// Playful escalating text for the shrinking "No" button.
const NO_LABELS = [
  "No",
  "Are you sure? 🥺",
  "Really?",
  "Think again 💭",
  "Last chance!",
];

// Encouraging nudges for the growing "Yes" button.
const YES_LABELS = ["Yes 💕", "Yes! 🥰", "Pick me! 💖", "Say yes 😍", "YES!! 💗"];

function celebrate() {
  const heart = confetti.shapeFromText({ text: "💖", scalar: 2 });
  const base = {
    spread: 360,
    ticks: 120,
    gravity: 0.5,
    decay: 0.94,
    startVelocity: 28,
    shapes: [heart],
    scalar: 2,
    colors: ["#ff6b9d", "#be185d", "#ec4899", "#ffd1dc"],
  };
  confetti({ ...base, particleCount: 40, origin: { x: 0.5, y: 0.45 } });
  setTimeout(
    () => confetti({ ...base, particleCount: 30, origin: { x: 0.2, y: 0.5 } }),
    150
  );
  setTimeout(
    () => confetti({ ...base, particleCount: 30, origin: { x: 0.8, y: 0.5 } }),
    300
  );
}

export default function Proposal() {
  const navigate = useNavigate();
  const [noCount, setNoCount] = useState(0);
  // random drift for the "No" button so it feels evasive
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });

  const isMaxed = noCount >= MAX_NO;

  // Yes grows in 5 steps. At max it nearly fills the viewport.
  const yesScale = 1 + noCount * 0.9;
  const yesLabel = YES_LABELS[Math.min(noCount, YES_LABELS.length - 1)];
  const noLabel = NO_LABELS[Math.min(noCount, NO_LABELS.length - 1)];

  function handleYes() {
    celebrate();
    setTimeout(() => navigate("/surprise"), 650);
  }

  function handleNo() {
    setNoCount((c) => Math.min(c + 1, MAX_NO));
    setNoOffset({
      x: (Math.random() - 0.5) * 180,
      y: (Math.random() - 0.5) * 90,
    });
  }

  return (
    <PageShell>
      <div className="card">
        <p className="eyebrow">A little question…</p>
        <motion.h1
          className="title"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
        >
          Will you be my girlfriend?
        </motion.h1>
        <p className="subtitle">
          Take your time… but there&apos;s really only one right answer 😉
        </p>

        <div
          className="row"
          style={{ minHeight: 120, position: "relative", gap: "1.25rem" }}
        >
          {/* YES button — grows with every "No" */}
          <motion.button
            type="button"
            className="btn"
            onClick={handleYes}
            animate={{ scale: yesScale }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            whileHover={{ scale: yesScale * 1.04 }}
            whileTap={{ scale: yesScale * 0.96 }}
            style={{
              zIndex: 5,
              transformOrigin: "center",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            {yesLabel}
          </motion.button>

          {/* NO button — shrinks, drifts and finally gives up */}
          {!isMaxed && (
            <motion.button
              type="button"
              className="btn btn--ghost"
              onClick={handleNo}
              animate={{
                scale: Math.max(1 - noCount * 0.16, 0.4),
                x: noOffset.x,
                y: noOffset.y,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ zIndex: 4 }}
            >
              {noLabel}
            </motion.button>
          )}
        </div>

        {isMaxed && (
          <motion.p
            className="subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ fontFamily: "var(--font-script-2)", fontSize: "1.4rem" }}
          >
            See? The heart knows 💗 — go on, tap yes!
          </motion.p>
        )}
      </div>

      {/* When fully maxed, an unmissable full-screen YES overlay */}
      {isMaxed && (
        <motion.button
          type="button"
          aria-label="Yes!"
          onClick={handleYes}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          style={overlayYes}
        >
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            YES! 💗
          </motion.span>
        </motion.button>
      )}
    </PageShell>
  );
}

const overlayYes: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 50,
  border: "none",
  cursor: "pointer",
  color: "#fff",
  fontFamily: "var(--font-script)",
  fontSize: "clamp(3rem, 14vw, 8rem)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background:
    "radial-gradient(circle at 50% 40%, #ff6b9d, #be185d 70%)",
  textShadow: "0 6px 24px rgba(0,0,0,0.25)",
};
