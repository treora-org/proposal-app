import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import PageShell from "../components/PageShell";
import HeartButton from "../components/HeartButton";

export default function Surprise() {
  const navigate = useNavigate();

  return (
    <PageShell heartCount={22}>
      <div className="card">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          style={{ marginBottom: "0.5rem" }}
        >
          <Heart
            size={64}
            fill="#ff6b9d"
            color="#be185d"
            style={{ filter: "drop-shadow(0 8px 16px rgba(190,24,93,0.3))" }}
          />
        </motion.div>

        <motion.h1
          className="title"
          animate={{ rotate: [0, -2, 2, -2, 0] }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Wait… you actually said yes??
        </motion.h1>

        <p className="subtitle">
          Best. Day. Ever. 🥹 Now let me take you somewhere special —
          shall we go on a date?
        </p>

        <div className="row">
          <HeartButton onClick={() => navigate("/when")}>
            Let&apos;s plan a date 💕
          </HeartButton>
        </div>
      </div>
    </PageShell>
  );
}
