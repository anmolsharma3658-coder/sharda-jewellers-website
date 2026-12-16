"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Opacity only: a transform or filter here would break the fixed and sticky sections inside pages.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
