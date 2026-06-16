import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CalendarHeart } from "lucide-react";
import PageShell from "../components/PageShell";
import HeartButton from "../components/HeartButton";
import { useProposal } from "../context/ProposalContext";

export default function When() {
  const navigate = useNavigate();
  const { date, time, update } = useProposal();

  const today = new Date().toISOString().split("T")[0];
  const ready = Boolean(date && time);

  return (
    <PageShell heartCount={14}>
      <div className="card">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          style={{ marginBottom: "0.25rem" }}
        >
          <CalendarHeart size={56} color="#be185d" />
        </motion.div>

        <h1 className="title">When shall it be?</h1>
        <p className="subtitle">Pick the perfect day and time for us 💞</p>

        <div className="stack" style={{ marginTop: "1.75rem" }}>
          <label className="field">
            <span className="field__label">📅 Date</span>
            <input
              className="input"
              type="date"
              min={today}
              value={date}
              onChange={(e) => update({ date: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">⏰ Time</span>
            <input
              className="input"
              type="time"
              value={time}
              onChange={(e) => update({ time: e.target.value })}
            />
          </label>
        </div>

        <div className="row">
          <HeartButton disabled={!ready} onClick={() => navigate("/food")}>
            Set the date 📅
          </HeartButton>
        </div>
      </div>
    </PageShell>
  );
}
