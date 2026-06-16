import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart, MailCheck, Loader2 } from "lucide-react";
import PageShell from "../components/PageShell";
import { useProposal } from "../context/ProposalContext";
import { getPickupInfo } from "../lib/datetime";

type SendState = "sending" | "sent" | "error";

export default function Done() {
  const navigate = useNavigate();
  const { date, time, food, foodEmoji } = useProposal();
  const [state, setState] = useState<SendState>("sending");
  const sentRef = useRef(false);

  const info = getPickupInfo(date, time);

  // Guard: if someone lands here without completing the flow, send them home.
  useEffect(() => {
    if (!date || !time || !food) navigate("/", { replace: true });
  }, [date, time, food, navigate]);

  useEffect(() => {
    if (sentRef.current || !date || !time || !food) return;
    sentRef.current = true;

    (async () => {
      try {
        const res = await fetch("/api/send-invite", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ date, time, food, foodEmoji }),
        });
        setState(res.ok ? "sent" : "error");
      } catch {
        setState("error");
      }
    })();
  }, [date, time, food, foodEmoji]);

  return (
    <PageShell heartCount={28}>
      <div className="card">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 12 }}
        >
          <Heart
            size={72}
            fill="#ff6b9d"
            color="#be185d"
            style={{ filter: "drop-shadow(0 10px 20px rgba(190,24,93,0.3))" }}
          />
        </motion.div>

        <h1 className="title" style={{ marginTop: "0.75rem" }}>
          Glad you didn&apos;t say no.
        </h1>

        {info && (
          <p className="subtitle">
            Be ready by{" "}
            <strong style={{ color: "var(--color-primary)" }}>
              {info.pickupTimeLabel}
            </strong>{" "}
            on{" "}
            <strong style={{ color: "var(--color-primary)" }}>
              {info.eventDateLabel}
            </strong>
            . I will come and get you. 💗
          </p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={detailBox}
        >
          <div>
            {foodEmoji} On the menu: <strong>{food}</strong>
          </div>
          {info && (
            <div>
              📅 Date at <strong>{info.eventTimeLabel}</strong>,{" "}
              {info.eventDateLabel}
            </div>
          )}
        </motion.div>

        <div style={statusRow} aria-live="polite">
          {state === "sending" && (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                style={{ display: "inline-flex" }}
              >
                <Loader2 size={18} />
              </motion.span>
              Sending the details &amp; a calendar invite…
            </>
          )}
          {state === "sent" && (
            <>
              <MailCheck size={18} color="#16a34a" />
              All set — see you on our date! 🎉
            </>
          )}
          {state === "error" && (
            <span style={{ color: "#b91c1c" }}>
              (Couldn&apos;t send the email, but the date is still on! 💌)
            </span>
          )}
        </div>
      </div>
    </PageShell>
  );
}

const detailBox: React.CSSProperties = {
  marginTop: "1.5rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  background: "rgba(255,255,255,0.65)",
  borderRadius: 18,
  padding: "1rem 1.25rem",
  fontFamily: "var(--font-body)",
  fontWeight: 600,
  color: "#6b2740",
};

const statusRow: React.CSSProperties = {
  marginTop: "1.25rem",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  fontFamily: "var(--font-body)",
  fontWeight: 600,
  fontSize: "0.95rem",
  color: "#6b2740",
  justifyContent: "center",
};
