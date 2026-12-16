"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function BrandSeal({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`flex items-center justify-center gap-4 ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px" }}
    >
      <motion.span
        aria-hidden
        className="h-px w-16 origin-right bg-gradient-to-r from-transparent to-gold/70 sm:w-24"
        variants={{ hidden: { scaleX: 0, opacity: 0 }, shown: { scaleX: 1, opacity: 1 } }}
        transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
      />
      <motion.span
        variants={{ hidden: { opacity: 0, y: 6 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <Image src="/sharda-logo.png" alt="" width={36} height={36} className="h-9 w-9" />
      </motion.span>
      <motion.span
        aria-hidden
        className="h-px w-16 origin-left bg-gradient-to-l from-transparent to-gold/70 sm:w-24"
        variants={{ hidden: { scaleX: 0, opacity: 0 }, shown: { scaleX: 1, opacity: 1 } }}
        transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
      />
    </motion.div>
  );
}
