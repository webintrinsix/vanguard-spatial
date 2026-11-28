import Backdrop from "@/components/Backdrop";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-ink">
      <Backdrop />
      <div className="relative z-10 mx-auto max-w-[1312px] px-6 md:px-8">
        <Nav />
        <Hero />
        <Gallery />
        <footer id="visit" className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-8 font-mono text-[11px] uppercase tracking-widest text-white/40">
          <span>© 2026 Vanguard Spatial</span>
          <span>Open daily · 10:00–22:00 · Oslo / Lisbon / Berlin / Tokyo</span>
        </footer>
      </div>
    </main>
  );
}
