export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="15" r="8" fill="#c9a24b" />
        <path d="M3 24 18 12l15 12v10H3Z" fill="#0b1b33" stroke="#c9a24b" strokeWidth="2" />
        <path d="M15 34v-8h6v8" fill="#c9a24b" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-[0.12em]">SANCITY</span>
        <span className="block text-[10px] font-bold tracking-[0.5em] text-gold">HOMES</span>
      </span>
    </span>
  );
}
