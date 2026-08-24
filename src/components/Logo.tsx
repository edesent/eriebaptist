/** The church's own emblem — a cross standing in an open Bible, wheat of the
 *  Kansas harvest on either side, sun rising over the prairie. Redrawn from
 *  their logo as clean vector geometry so it stays sharp at any size. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} aria-hidden="true">
      <defs>
        <clipPath id="ebc-disc">
          <circle cx="64" cy="56" r="42" />
        </clipPath>
        <linearGradient id="ebc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7c877" />
          <stop offset=".6" stopColor="#f0b558" />
          <stop offset="1" stopColor="#e9a742" />
        </linearGradient>
        <linearGradient id="ebc-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5a1e" />
          <stop offset=".38" stopColor="#b8862f" />
          <stop offset="1" stopColor="#764a15" />
        </linearGradient>
        <linearGradient id="ebc-grain" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#d29722" />
          <stop offset="1" stopColor="#f7d888" />
        </linearGradient>
        <linearGradient id="ebc-page" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c60b2" />
          <stop offset="1" stopColor="#0d3866" />
        </linearGradient>
        <g id="ebc-stalk">
          <path d="M0 0V-46" stroke="#bd881f" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <ellipse cx="0" cy="-51" rx="3.5" ry="7.2" />
          <ellipse cx="-4.7" cy="-43" rx="3.5" ry="7" transform="rotate(-30 -4.7 -43)" />
          <ellipse cx="4.7" cy="-43" rx="3.5" ry="7" transform="rotate(30 4.7 -43)" />
          <ellipse cx="-4.7" cy="-34" rx="3.5" ry="7" transform="rotate(-30 -4.7 -34)" />
          <ellipse cx="4.7" cy="-34" rx="3.5" ry="7" transform="rotate(30 4.7 -34)" />
          <ellipse cx="-4.5" cy="-25" rx="3.3" ry="6.6" transform="rotate(-30 -4.5 -25)" />
          <ellipse cx="4.5" cy="-25" rx="3.3" ry="6.6" transform="rotate(30 4.5 -25)" />
          <ellipse cx="-4.2" cy="-17" rx="3" ry="6" transform="rotate(-30 -4.2 -17)" />
          <ellipse cx="4.2" cy="-17" rx="3" ry="6" transform="rotate(30 4.2 -17)" />
        </g>
        <path id="ebc-page-l" d="M64 121C46 110 25 102 4 98c0-13 4-24 11-32 20 5 38 17 49 33Z" />
      </defs>

      <g clipPath="url(#ebc-disc)">
        <circle cx="64" cy="56" r="42" fill="url(#ebc-sky)" />
        <g fill="#fffaee">
          <path d="M64 56 43 8l11-3Z" /><path d="M64 56 58 4h11Z" /><path d="M64 56 74 5l11 3Z" />
          <path d="M64 56 26 19l8-8Z" /><path d="M64 56 94 11l8 8Z" />
          <path d="M64 56 14 35l5-10Z" /><path d="M64 56 109 25l5 10Z" />
          <path d="M64 56 11 52v-9Z" /><path d="M64 56 117 43v9Z" />
        </g>
        <path d="M18 64c15-15 29-14 44-3s28 9 50-9v52H18Z" fill="#aecb75" />
        <path d="M18 76c18-13 32-9 46 2s30 5 48-13v39H18Z" fill="#6d9e4d" />
        <path d="M18 89c20-11 35-5 48 5s28 2 46-11v19H18Z" fill="#44763b" />
      </g>

      <g fill="#dfa930">
        <use href="#ebc-page-l" transform="translate(64,118) scale(1.07) translate(-64,-118)" />
        <use href="#ebc-page-l" transform="translate(128,0) scale(-1,1) translate(64,118) scale(1.07) translate(-64,-118)" />
      </g>
      <g fill="url(#ebc-page)">
        <use href="#ebc-page-l" />
        <use href="#ebc-page-l" transform="translate(128,0) scale(-1,1)" />
      </g>

      <g fill="url(#ebc-grain)">
        <use href="#ebc-stalk" transform="translate(52,104) rotate(-22)" />
        <use href="#ebc-stalk" transform="translate(76,104) rotate(22)" />
      </g>

      <path d="M56.5 2h15v108h-15Z" fill="url(#ebc-wood)" />
      <path d="M33 34h62v16H33Z" fill="url(#ebc-wood)" />
      <path d="M56.5 34h15v16h-15Z" fill="#a2731f" />
    </svg>
  );
}

/** Mark + wordmark, for the header and footer. `tone` flips the wordmark
 *  colour for use on a dark plate. */
export function Logo({
  className = "",
  markClass = "h-14 w-14",
  tone = "light",
}: {
  className?: string;
  markClass?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className={`${markClass} shrink-0`} />
      <span className="flex flex-col leading-none">
        <span
          className={`display text-[1.15rem] sm:text-[1.35rem] font-bold tracking-[0.02em] ${
            tone === "dark" ? "text-cream" : "text-navy"
          }`}
        >
          Erie Baptist
        </span>
        <span
          className={`mt-[0.3em] text-[0.6rem] sm:text-[0.66rem] font-semibold uppercase tracking-[0.32em] ${
            tone === "dark" ? "text-gold-soft" : "text-gold"
          }`}
        >
          Church
        </span>
      </span>
    </span>
  );
}
