"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Tag = "Light" | "Sound" | "Kinetic" | "Immersive";
type Item = { no: string; title: string; tag: Tag; city: string; year: number };

const items: Item[] = [
  { no: "041", title: "Halo Corridor", tag: "Light", city: "Oslo", year: 2025 },
  { no: "087", title: "Tide Engine", tag: "Kinetic", city: "Lisbon", year: 2026 },
  { no: "112", title: "Low Cathedral", tag: "Sound", city: "Berlin", year: 2024 },
  { no: "139", title: "Field of Static", tag: "Immersive", city: "Tokyo", year: 2026 },
  { no: "018", title: "Prism Archive", tag: "Light", city: "Rotterdam", year: 2023 },
  { no: "054", title: "Slow Machine", tag: "Kinetic", city: "Zurich", year: 2025 },
  { no: "073", title: "Choir of Wires", tag: "Sound", city: "Seoul", year: 2026 },
  { no: "096", title: "Undertow Room", tag: "Immersive", city: "Mexico City", year: 2024 },
];

const bg: Record<Tag, string> = {
  Light: "radial-gradient(circle at 50% 28%, #6f63d9 0%, rgba(80,70,190,.35) 28%, transparent 60%), #0b0c16",
  Kinetic: "conic-gradient(from 200deg at 25% 40%, #0a8f7a, #0b0c16 30%, #3b2aa8 60%, #2d2186 100%)",
  Sound: "radial-gradient(circle at 30% 30%, #d3306d 0%, rgba(160,40,90,.4) 35%, transparent 65%), #2a0d1a",
  Immersive: "linear-gradient(210deg, #0a8f7a 0%, rgba(10,143,122,.25) 45%, #0b0c16 80%)",
};

const filters = ["All", "Light", "Sound", "Kinetic", "Immersive", "2024-26"] as const;

export default function Gallery() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const [q, setQ] = useState("");

  const list = useMemo(() => items.filter((i) => {
    const okF = f === "All" || i.tag === f || (f === "2024-26" && i.year >= 2024);
    const okQ = !q || `${i.title} ${i.city}`.toLowerCase().includes(q.toLowerCase());
    return okF && okQ;
  }), [f, q]);

  // Scales the 8 sample cards up to the full archive count shown in the hero.
  const total = Math.round((list.length / items.length) * 148);

  return (
    <section id="installations" className="scroll-mt-24 pb-24">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="mr-1 text-[15px] text-white/80">Filter</span>
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} className={`pill relative px-4 py-1.5 font-mono text-xs ${f === x ? "text-white" : "text-white/60 hover:border-white/40 hover:text-white"}`}>
            {f === x && <motion.span layoutId="chip" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full border border-violet bg-violet/30" />}
            <span className="relative">{x}</span>
          </button>
        ))}
        <input
          value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or city" aria-label="Search installations"
          className="pill ml-auto w-44 bg-transparent px-4 py-1.5 font-mono text-xs text-white outline-none placeholder:text-white/30 focus:border-teal/60 focus:w-56"
        />
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/40">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={total} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="inline-block">{total}</motion.span>
          </AnimatePresence>{" "}results / updating live
        </span>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((i, idx) => (
            <motion.article
              key={i.no} layout
              initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              className="group relative flex h-[250px] cursor-pointer flex-col justify-end overflow-hidden rounded-[22px] border border-white/10 p-5 transition-[border-color,box-shadow] duration-500 hover:border-white/30 hover:shadow-[0_24px_60px_-20px_rgba(124,108,240,.6)]"
            >
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110" style={{ background: bg[i.tag] }} />
              <div className="absolute inset-0 bg-[radial-gradient(220px_circle_at_var(--mx,50%)_var(--my,50%),rgba(255,255,255,.16),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="relative">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">No. {i.no} / {i.tag}</p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">{i.title}</h3>
                <p className="flex items-center justify-between text-sm text-white/60">
                  {i.city}, {i.year}
                  <span className="translate-x-[-6px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                </p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && <p className="py-16 text-center font-mono text-sm text-white/40">No installations match. Try clearing the search.</p>}
    </section>
  );
}
