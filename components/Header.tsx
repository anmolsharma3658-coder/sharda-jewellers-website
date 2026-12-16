"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV = [
  { label: "Collections", href: "/gallery" },
  { label: "Rates", href: "/rates" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open
          ? "bg-ivory"
          : scrolled
            ? "bg-ivory/70 shadow-[0_1px_0_rgba(184,150,62,0.18),0_12px_32px_-16px_rgba(17,17,17,0.18)] backdrop-blur-2xl backdrop-saturate-150"
            : "bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:px-8 ${
          scrolled ? "py-2.5" : "py-4"
        }`}
      >
        {/* Cream panel keeps the maroon Hindi lines legible over the dark hero. */}
        <motion.div
          className="relative z-50"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/"
            className={`flex shrink-0 items-center rounded-lg bg-[#FBF4EA] px-3 py-1.5 ring-1 transition-[box-shadow] duration-700 ${
              scrolled || open
                ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ring-gold/15"
                : "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-14px_rgba(0,0,0,0.6)] ring-white/40"
            }`}
            onClick={() => setOpen(false)}
          >
            <Image
              src="/sharda-logo-wide-header.png"
              alt="Sharda Jewellers logo"
              width={623}
              height={240}
              className={`w-auto transition-[height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                scrolled ? "h-12 md:h-16" : "h-14 md:h-20"
              }`}
              sizes="(min-width: 768px) 208px, 146px"
              priority
            />
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className={`group relative text-[13px] font-medium uppercase tracking-[0.15em] transition-colors duration-500 ${
                  scrolled
                    ? "text-charcoal hover:text-gold"
                    : "text-ivory/90 hover:text-ivory"
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
              </Link>
            </motion.div>
          ))}
          <motion.a
            href="https://wa.me/919137761477"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 + NAV.length * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="ml-2 border border-gold/40 px-5 py-2 text-[12px] font-medium uppercase tracking-[0.15em] text-gold transition-colors duration-500 hover:bg-gold hover:text-ivory"
          >
            WhatsApp Us
          </motion.a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-px w-6 transition-all duration-300 ${
              open
                ? "translate-y-[3.5px] rotate-45 bg-charcoal"
                : scrolled
                  ? "bg-charcoal"
                  : "bg-ivory"
            }`}
          />
          <span
            className={`h-px w-6 transition-all duration-300 ${
              open
                ? "-translate-y-[3.5px] -rotate-45 bg-charcoal"
                : scrolled
                  ? "bg-charcoal"
                  : "bg-ivory"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-ivory lg:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-2xl font-medium text-charcoal transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="https://wa.me/919137761477"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-4 border border-gold px-8 py-3 text-sm font-medium uppercase tracking-[0.2em] text-gold transition-all hover:bg-gold hover:text-ivory"
                >
                  WhatsApp Us
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
