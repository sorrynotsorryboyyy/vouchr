type Pose = "sit" | "wave" | "jump";

const FROG = "var(--frog)";
const DARK = "var(--frog-dark)";
const BELLY = "var(--frog-belly)";
const INK = "var(--ink)";
const CHEEK = "var(--cheek)";

/** Vouchr's original frog mascot, drawn inline so it follows the theme tokens. */
export function Mascot({ pose = "sit", className = "" }: { pose?: Pose; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {/* Back legs */}
      {pose === "jump" ? (
        <g stroke={DARK} strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M40 88 Q30 102 18 110" />
          <path d="M80 88 Q90 102 102 110" />
        </g>
      ) : (
        <g fill={DARK}>
          <ellipse cx="30" cy="94" rx="16" ry="11" />
          <ellipse cx="90" cy="94" rx="16" ry="11" />
          <ellipse cx="24" cy="105" rx="12" ry="5" />
          <ellipse cx="96" cy="105" rx="12" ry="5" />
        </g>
      )}
      {pose === "jump" && (
        <g fill={DARK}>
          <ellipse cx="15" cy="111" rx="8" ry="4" />
          <ellipse cx="105" cy="111" rx="8" ry="4" />
        </g>
      )}

      {/* Body and belly */}
      <ellipse cx="60" cy="72" rx="38" ry="31" fill={FROG} />
      <ellipse cx="60" cy="82" rx="24" ry="17" fill={BELLY} />

      {/* Eyes */}
      <circle cx="40" cy="44" r="15" fill={FROG} />
      <circle cx="80" cy="44" r="15" fill={FROG} />
      <circle cx="40" cy="43" r="10" fill="#fff" />
      <circle cx="80" cy="43" r="10" fill="#fff" />
      <circle cx="42" cy="45" r="5" fill={INK} />
      <circle cx="82" cy="45" r="5" fill={INK} />
      <circle cx="44" cy="43" r="1.6" fill="#fff" />
      <circle cx="84" cy="43" r="1.6" fill="#fff" />

      {/* Cheeks and smile */}
      <ellipse cx="33" cy="64" rx="6" ry="3.8" fill={CHEEK} opacity="0.85" />
      <ellipse cx="87" cy="64" rx="6" ry="3.8" fill={CHEEK} opacity="0.85" />
      <path d="M49 63 Q60 73 71 63" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Arms */}
      <g stroke={FROG} strokeWidth="9" strokeLinecap="round" fill="none">
        {pose === "jump" && (
          <>
            <path d="M28 70 Q16 62 12 48" />
            <path d="M92 70 Q104 62 108 48" />
          </>
        )}
        {pose === "wave" && (
          <>
            <path d="M93 72 Q106 62 105 44" />
            <path d="M30 76 Q24 84 30 90" stroke={DARK} />
          </>
        )}
      </g>
      {pose === "jump" && (
        <g fill={FROG}>
          <circle cx="12" cy="45" r="6" />
          <circle cx="108" cy="45" r="6" />
        </g>
      )}
      {pose === "wave" && <circle cx="105" cy="41" r="6.5" fill={FROG} />}
      {pose === "sit" && (
        <g fill={DARK}>
          <ellipse cx="44" cy="92" rx="7" ry="4.5" />
          <ellipse cx="76" cy="92" rx="7" ry="4.5" />
        </g>
      )}
    </svg>
  );
}

/** Head only, for the logo and small spots. */
export function MascotHead({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <ellipse cx="32" cy="40" rx="27" ry="20" fill={FROG} />
      <circle cx="19" cy="22" r="11" fill={FROG} />
      <circle cx="45" cy="22" r="11" fill={FROG} />
      <circle cx="19" cy="21" r="7" fill="#fff" />
      <circle cx="45" cy="21" r="7" fill="#fff" />
      <circle cx="20.5" cy="22.5" r="3.6" fill={INK} />
      <circle cx="46.5" cy="22.5" r="3.6" fill={INK} />
      <ellipse cx="12" cy="38" rx="4" ry="2.6" fill={CHEEK} />
      <ellipse cx="52" cy="38" rx="4" ry="2.6" fill={CHEEK} />
      <path d="M23 39 Q32 47 41 39" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
