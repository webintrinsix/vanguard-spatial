"use client";
import { motion, type Variants } from "framer-motion";
import RenderCard from "./RenderCard";

const stagger: Variants = { show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } } };
const rise: Variants = {
  hidden: { y: 28, opacity: 0, filter: "blur(8px)" },
  show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="index" className="grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1.05fr_1fr] lg:pb-20">
      <motion.div variants={stagger} initial="hidden" animate="show">
        <motion.p variants={rise} className="eyebrow mb-5">Procedural Museum Index / 2026</motion.p>
        <motion.h1 variants={rise} className="font-display text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-[#e9e8ff] sm:text-6xl lg:text-[76px]">
          Space,{" "}
          <span className="animate-shine bg-[linear-gradient(90deg,#8d7bff,#1fd6c1,#8d7bff)] bg-[length:200%_auto] bg-clip-text text-transparent">rendered</span>{" "}
          as data.
        </motion.h1>
        <motion.p variants={rise} className="mt-7 max-w-[34rem] text-lg leading-relaxed text-[#9a97c9]">
          A living index of spatial installations. Every piece is drawn in layers on canvas and filtered in real time, so you move through the museum instead of scrolling a list.
        </motion.p>
        <motion.div variants={rise} className="mt-9 flex flex-wrap gap-3">
          <a href="#installations" className="pill border-white bg-white px-7 py-3.5 text-[15px] font-medium text-ink hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-8px_rgba(124,108,240,.8)]">
            Explore 148 installations
          </a>
          <button onClick={() => window.dispatchEvent(new Event("render-boost"))} className="pill px-7 py-3.5 text-[15px] text-white/85 hover:-translate-y-0.5 hover:border-teal/60 hover:bg-white/5">
            Watch the render
          </button>
        </motion.div>
      </motion.div>
      <RenderCard />
    </section>
  );
}
