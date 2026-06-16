import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import PageShell from "../components/PageShell";
import HeartButton from "../components/HeartButton";
import { useProposal } from "../context/ProposalContext";

const FOODS = [
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍣", label: "Sushi" },
  { emoji: "🍝", label: "Pasta" },
  { emoji: "🍔", label: "Burgers" },
  { emoji: "🌮", label: "Tacos" },
  { emoji: "🍜", label: "Ramen" },
  { emoji: "🍦", label: "Desserts" },
  { emoji: "☕", label: "Cozy Café" },
  { emoji: "🍰", label: "Cake & Tea" },
];

const MAX_PICKS = 3;

export default function Food() {
  const navigate = useNavigate();
  const { food, update } = useProposal();

  const selectedLabels = food ? food.split(", ") : [];

  function toggle(label: string) {
    let next: string[];
    if (selectedLabels.includes(label)) {
      next = selectedLabels.filter((l) => l !== label);
    } else {
      if (selectedLabels.length >= MAX_PICKS) return;
      next = [...selectedLabels, label];
    }
    const emojis = next
      .map((l) => FOODS.find((f) => f.label === l)?.emoji ?? "")
      .join("");
    update({ food: next.join(", "), foodEmoji: emojis });
  }

  return (
    <PageShell heartCount={14}>
      <div className="card">
        <h1 className="title">What are you craving?</h1>
        <p className="subtitle">
          Pick up to {MAX_PICKS} we&apos;ll feast on together 🍽️💕
        </p>

        <div className="food-grid" role="group" aria-label="Food choices">
          {FOODS.map((f, i) => {
            const selected = selectedLabels.includes(f.label);
            const atLimit =
              !selected && selectedLabels.length >= MAX_PICKS;
            return (
              <motion.button
                key={f.label}
                type="button"
                className="food-card"
                aria-pressed={selected}
                disabled={atLimit}
                onClick={() => toggle(f.label)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                whileHover={atLimit ? undefined : { scale: 1.05 }}
                whileTap={atLimit ? undefined : { scale: 0.95 }}
              >
                {selected && (
                  <span className="food-card__check">
                    <Check size={20} strokeWidth={3} />
                  </span>
                )}
                <span className="emoji" aria-hidden="true">
                  {f.emoji}
                </span>
                <span>{f.label}</span>
              </motion.button>
            );
          })}
        </div>

        <div className="row" style={{ marginTop: 0 }}>
          <HeartButton disabled={!food} onClick={() => navigate("/done")}>
            Let&apos;s go 🚀
          </HeartButton>
        </div>
      </div>
    </PageShell>
  );
}
