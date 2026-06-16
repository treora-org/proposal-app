import { motion } from "framer-motion";
import type { ReactNode } from "react";
import FloatingHearts from "./FloatingHearts";

type Props = {
  children: ReactNode;
  heartCount?: number;
};

/** Shared romantic backdrop + entrance transition wrapper for every page. */
export default function PageShell({ children, heartCount }: Props) {
  return (
    <motion.section
      className="shell"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <FloatingHearts count={heartCount} />
      <motion.div
        className="shell__content"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}
