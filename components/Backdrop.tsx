export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute -left-40 top-20 h-[640px] w-[640px] animate-drift rounded-full bg-violet-glow/70 blur-[140px]" />
      <div className="absolute -right-32 -top-20 h-[560px] w-[560px] animate-drift rounded-full bg-teal-deep/50 blur-[140px] [animation-delay:-5s]" />
      <div className="absolute bottom-[-120px] left-1/3 h-[480px] w-[640px] animate-drift rounded-full bg-rose/20 blur-[150px] [animation-delay:-9s]" />
      <div className="grid-lines absolute inset-0" />
    </div>
  );
}
