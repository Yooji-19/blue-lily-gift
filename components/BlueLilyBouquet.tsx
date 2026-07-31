type LilyProps = {
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  shade?: "light" | "medium" | "deep";
};

const lilyColors = {
  light: { outer: "#B9D4E8", inner: "#DCEBF5", detail: "#789FBC" },
  medium: { outer: "#8DB7D4", inner: "#C4DCEB", detail: "#5F88A6" },
  deep: { outer: "#709EBD", inner: "#ABCBE0", detail: "#4D7796" },
};

function Lily({ x, y, scale = 1, rotation = 0, shade = "medium" }: LilyProps) {
  const colors = lilyColors[shade];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-25"
          rx="12"
          ry="31"
          transform={`rotate(${angle})`}
          fill={colors.outer}
          stroke="#FFFFFF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
      ))}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-17"
          rx="6.5"
          ry="21"
          transform={`rotate(${angle})`}
          fill={colors.inner}
          opacity="0.82"
        />
      ))}
      <circle cx="0" cy="0" r="8.5" fill="#F2D7A0" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <line x1="0" y1="0" x2="0" y2="-16" stroke={colors.detail} strokeWidth="1.5" />
          <circle cx="0" cy="-18" r="2.2" fill="#C59C62" />
        </g>
      ))}
    </g>
  );
}

export default function BlueLilyBouquet({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 520 660"
      role="img"
      aria-label="A wrapped bouquet of blue lilies"
      className={compact ? "bouquet-svg bouquet-svg--compact" : "bouquet-svg"}
    >
      <defs>
        <linearGradient id="paperFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4E9D8" />
          <stop offset="100%" stopColor="#D9C8B5" />
        </linearGradient>
        <linearGradient id="paperSide" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E6D9C8" />
          <stop offset="100%" stopColor="#CBB6A0" />
        </linearGradient>
        <linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#87AFCB" />
          <stop offset="50%" stopColor="#B6CEE0" />
          <stop offset="100%" stopColor="#7199B7" />
        </linearGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#554B45" floodOpacity="0.18" />
        </filter>
      </defs>

      <g filter="url(#softShadow)">
        <g opacity="0.88">
          <path d="M165 446 C190 370, 208 294, 230 205" stroke="#67836B" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M220 456 C230 360, 247 267, 260 174" stroke="#6D876F" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M285 454 C287 360, 293 274, 302 192" stroke="#5F7A64" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M340 448 C322 358, 330 281, 349 210" stroke="#6C876E" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M198 447 C171 368, 161 300, 174 231" stroke="#5F7A64" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M314 455 C360 374, 372 318, 372 258" stroke="#67836B" strokeWidth="6" fill="none" strokeLinecap="round" />
        </g>

        <g fill="#83977C">
          <ellipse cx="188" cy="333" rx="18" ry="48" transform="rotate(-48 188 333)" />
          <ellipse cx="215" cy="301" rx="15" ry="43" transform="rotate(34 215 301)" />
          <ellipse cx="246" cy="350" rx="17" ry="45" transform="rotate(-28 246 350)" />
          <ellipse cx="295" cy="320" rx="17" ry="48" transform="rotate(31 295 320)" />
          <ellipse cx="337" cy="340" rx="16" ry="44" transform="rotate(43 337 340)" />
          <ellipse cx="363" cy="307" rx="14" ry="40" transform="rotate(-31 363 307)" />
          <ellipse cx="165" cy="285" rx="13" ry="38" transform="rotate(-42 165 285)" />
          <ellipse cx="327" cy="272" rx="14" ry="40" transform="rotate(35 327 272)" />
        </g>

        <g fill="#A6B49B" opacity="0.9">
          <circle cx="155" cy="220" r="6" />
          <circle cx="143" cy="244" r="5" />
          <circle cx="381" cy="230" r="6" />
          <circle cx="395" cy="254" r="5" />
          <circle cx="178" cy="193" r="4.5" />
          <circle cx="363" cy="184" r="4.5" />
        </g>

        <Lily x={176} y={208} scale={1.02} rotation={-14} shade="light" />
        <Lily x={260} y={164} scale={1.13} rotation={8} shade="deep" />
        <Lily x={347} y={212} scale={1.02} rotation={16} shade="medium" />
        <Lily x={220} y={254} scale={0.92} rotation={-5} shade="medium" />
        <Lily x={303} y={258} scale={0.96} rotation={9} shade="light" />
        <Lily x={151} y={278} scale={0.78} rotation={-20} shade="deep" />
        <Lily x={383} y={281} scale={0.78} rotation={18} shade="deep" />

        <path d="M116 349 L252 614 L263 390 Z" fill="url(#paperSide)" />
        <path d="M404 349 L267 614 L257 390 Z" fill="#D5C2AD" />
        <path d="M116 349 C170 385 220 400 261 398 L252 614 Z" fill="url(#paperFront)" />
        <path d="M404 349 C350 385 302 400 261 398 L267 614 Z" fill="#E7D9C8" />
        <path d="M116 349 C170 373 220 386 260 385 C302 386 350 373 404 349" fill="none" stroke="#F8F0E4" strokeWidth="5" opacity="0.8" />

        <rect x="215" y="441" width="92" height="34" rx="14" fill="url(#ribbon)" />
        <path d="M220 463 C179 482 177 522 215 512 C241 506 250 482 257 464" fill="#8EAFC6" />
        <path d="M302 463 C344 481 345 520 309 512 C282 506 273 482 265 464" fill="#769CB7" />
        <circle cx="261" cy="458" r="19" fill="#B8D0E2" />
        <path d="M244 468 L229 560 L264 523 L260 474 Z" fill="#86AFCB" />
        <path d="M279 468 L295 560 L260 523 L263 474 Z" fill="#7199B7" />
      </g>
    </svg>
  );
}
