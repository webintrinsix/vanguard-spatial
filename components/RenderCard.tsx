"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function RenderCard() {
  const cv = useRef<HTMLCanvasElement>(null);
  const xr = useRef<HTMLSpanElement>(null), yr = useRef<HTMLSpanElement>(null);
  const lr = useRef<HTMLSpanElement>(null), dr = useRef<HTMLSpanElement>(null), fr = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const c = cv.current!, ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0, t = 0, n = 0, last = performance.now(), fps = 60, speed = 1, target = 1;
    const m = { x: 0.482, y: 0.911, sx: 0.482, sy: 0.911 };
    const fit = () => {
      const r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      w = r.width; h = r.height; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const ro = new ResizeObserver(fit); ro.observe(c); fit();
    const move = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      m.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      m.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };
    let timer: ReturnType<typeof setTimeout>;
    const boost = () => { target = 5; clearTimeout(timer); timer = setTimeout(() => (target = 1), 2600); };
    window.addEventListener("mousemove", move);
    window.addEventListener("render-boost", boost);

    const ring = (cx: number, cy: number, r: number, col: string, dots: number, dir: number) => {
      ctx.strokeStyle = col; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = col;
      for (let i = 0; i < dots; i++) {
        const a = dir * t * 0.5 + (i * Math.PI * 2) / dots;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.4, 0, 7); ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(now - last, 100); last = now; n++;
      fps += (1000 / Math.max(dt, 1) - fps) * 0.05; speed += (target - speed) * 0.06; t += (dt / 1000) * speed;
      m.sx += (m.x - m.sx) * 0.06; m.sy += (m.y - m.sy) * 0.06;
      const layer = (Math.floor(t / 3) % 7) + 1, R = Math.min(w, h) * 0.43;
      const cx = w / 2, cy = h / 2, px = (m.sx - 0.5) * 22, py = (m.sy - 0.5) * 22;
      ctx.clearRect(0, 0, w, h);

      ring(cx, cy, R, "rgba(124,108,240,.6)", layer + 1, 1);
      ctx.save(); ctx.translate(cx + px * 0.5, cy + py * 0.5); ctx.rotate(0.55 + t * 0.12);
      ctx.strokeStyle = "rgba(255,255,255,.28)"; const s = R * 1.5; ctx.strokeRect(-s / 2, -s / 2, s, s); ctx.restore();
      ring(cx + px * 0.7, cy + py * 0.7, R * 0.75, "rgba(31,214,193,.7)", layer, -1);
      ring(cx + px, cy + py, R * 0.48, "rgba(224,60,120,.75)", layer - 1 || 1, 1.6);

      const or = R * 0.23 * (1 + 0.035 * Math.sin(t * 2.2)), ox = cx + px * 1.3, oy = cy + py * 1.3;
      const g = ctx.createRadialGradient(ox - or * 0.25, oy - or * 0.3, or * 0.05, ox, oy, or);
      g.addColorStop(0, "#fff"); g.addColorStop(0.35, "#b4a9ff"); g.addColorStop(1, "#6a58e6");
      ctx.shadowColor = "rgba(140,120,255,.8)"; ctx.shadowBlur = 40; ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(ox, oy, or, 0, 7); ctx.fill(); ctx.shadowBlur = 0;

      if (n % 6 === 0) {
        xr.current!.textContent = m.sx.toFixed(3); yr.current!.textContent = m.sy.toFixed(3);
        lr.current!.textContent = String(layer).padStart(2, "0");
        dr.current!.textContent = String(Math.round(72 + Math.sin(t * 0.7) * 8));
        fr.current!.textContent = String(Math.min(60, Math.round(fps)));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); window.removeEventListener("mousemove", move); window.removeEventListener("render-boost", boost); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative aspect-square w-full overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(ellipse_at_85%_85%,rgba(10,143,122,.55),transparent_60%),radial-gradient(ellipse_at_20%_25%,rgba(80,60,170,.35),transparent_55%),#080a14] shadow-[0_30px_120px_-30px_rgba(124,108,240,.5)]">
        <canvas ref={cv} className="absolute inset-0 h-full w-full" />
        <div className="absolute left-5 top-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-teal" />
          Live render / Layer <span ref={lr}>04</span> of 07
        </div>
        <div className="absolute inset-x-5 bottom-4 flex justify-between font-mono text-[11px] tracking-widest text-white/50">
          <span>X <span ref={xr}>0.482</span> &nbsp; Y <span ref={yr}>0.911</span></span>
          <span>DENSITY <span ref={dr}>72</span>%</span>
          <span><span ref={fr}>60</span> FPS</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
