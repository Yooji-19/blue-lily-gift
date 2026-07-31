export default function EnvelopeIcon({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 120 92" aria-hidden="true" className="envelope-svg">
      <rect x="8" y="20" width="104" height="64" rx="10" fill="#FFF9EA" stroke="#6E8798" strokeWidth="3" />
      <path d="M11 29 L60 62 L109 29" fill="#F2E4C9" stroke="#6E8798" strokeWidth="3" strokeLinejoin="round" />
      <path d="M10 80 L44 50" stroke="#A5BFD2" strokeWidth="3" />
      <path d="M110 80 L76 50" stroke="#A5BFD2" strokeWidth="3" />
      <path
        d="M10 23 L60 56 L110 23 L60 4 Z"
        fill="#F8EED8"
        stroke="#6E8798"
        strokeWidth="3"
        strokeLinejoin="round"
        className={open ? "envelope-flap envelope-flap--open" : "envelope-flap"}
      />
      <circle cx="60" cy="61" r="8" fill="#88AAC2" />
    </svg>
  );
}
