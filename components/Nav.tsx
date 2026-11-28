"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const links = [["Index", "#index"], ["Installations", "#installations"], ["Archive", "#installations"], ["Visit", "#visit"]];

export default function Nav() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 -mx-6 flex items-center justify-between px-6 py-6 transition-all duration-500 md:-mx-8 md:px-8 ${stuck ? "bg-ink/70 py-4 backdrop-blur-xl" : ""}`}
    >
      <a href="#index" className="font-display text-xl font-bold tracking-tight text-white md:text-2xl">VANGUARD SPATIAL</a>
      <nav className="hidden gap-9 md:flex">
        {links.map(([l, h]) => (
          <a key={l} href={h} className="group relative font-mono text-xs uppercase tracking-[0.16em] text-white/65 transition-colors hover:text-white">
            {l}
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        ))}
      </nav>
      <a href="#installations" className="pill border-teal/40 px-5 py-2.5 font-mono text-xs tracking-wider text-teal hover:bg-teal hover:text-ink">
        Open the index →
      </a>
    </motion.header>
  );
}
