import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "ghost";
  className?: string;
  ariaLabel?: string;
};

/** Bouncy, on-theme button with press/hover spring feedback. */
export default function HeartButton({
  children,
  onClick,
  disabled,
  variant = "primary",
  className = "",
  ariaLabel,
}: Props) {
  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      className={`btn ${variant === "ghost" ? "btn--ghost" : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );
}
