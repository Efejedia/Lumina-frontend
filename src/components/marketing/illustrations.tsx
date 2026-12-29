/* Hand-drawn SVG illustrations in the Lumina palette (cream, bottle green, amber). */

const G = '#134634';
const G200 = '#A8CBB8';
const G100 = '#D3E5DB';
const CREAM = '#EFE8D8';
const PAPER = '#FFFDF8';
const LINE = '#E5DECC';
const BAR = '#D6CCB2';
const AMBER = '#C98A2B';

export function UnderstandIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} role="img" aria-label="A customer message parsed into an intent">
      <rect width="320" height="200" rx="20" fill={CREAM} />
      <circle cx="270" cy="34" r="48" fill={G100} opacity=".7" />
      <rect x="24" y="30" width="176" height="56" rx="16" fill={PAPER} stroke={LINE} />
      <rect x="40" y="46" width="118" height="6" rx="3" fill={BAR} />
      <rect x="40" y="60" width="74" height="6" rx="3" fill={BAR} />
      <rect x="120" y="57" width="52" height="12" rx="6" fill="#F3E2B6" />
      <path d="M146 92 C 146 116, 198 108, 206 130" stroke={G} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="206" cy="132" r="5" fill={G} />
      <rect x="150" y="138" width="148" height="40" rx="14" fill={G} />
      <circle cx="172" cy="158" r="7" fill={AMBER} />
      <rect x="188" y="150" width="92" height="6" rx="3" fill={G200} />
      <rect x="188" y="162" width="58" height="6" rx="3" fill={G200} opacity=".6" />
    </svg>
  );
}

export function ActIllustration({ className }: { className?: string }) {
  const rows = [66, 96, 126];
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} role="img" aria-label="Lumina completing steps in your systems">
      <rect width="320" height="200" rx="20" fill={CREAM} />
      <circle cx="48" cy="164" r="44" fill={G100} opacity=".7" />
      <rect x="52" y="26" width="216" height="148" rx="18" fill={PAPER} stroke={LINE} />
      <rect x="70" y="42" width="72" height="8" rx="4" fill={G} />
      {rows.map((y, i) => (
        <g key={y}>
          {i < 2 ? (
            <>
              <circle cx="82" cy={y + 6} r="10" fill={G} />
              <path d={`M77 ${y + 6} l4 4 l8 -9`} stroke={PAPER} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : (
            <>
              <circle cx="82" cy={y + 6} r="10" stroke="#F3E2B6" strokeWidth="2" />
              <circle
                cx="82"
                cy={y + 6}
                r="10"
                stroke={AMBER}
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="16 48"
                className="animate-spin"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            </>
          )}
          <rect x="102" y={y} width={i === 0 ? 110 : i === 1 ? 92 : 124} height="6" rx="3" fill={BAR} />
          <rect x="102" y={y + 12} width={i === 0 ? 64 : 80} height="5" rx="2.5" fill={LINE} />
        </g>
      ))}
    </svg>
  );
}

export function HandoffIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 200" fill="none" className={className} role="img" aria-label="Lumina handing a conversation to a human with full context">
      <rect width="320" height="200" rx="20" fill={CREAM} />
      <circle cx="84" cy="112" r="36" fill={G} />
      <path d="M84 92 L88.5 107.5 L104 112 L88.5 116.5 L84 132 L79.5 116.5 L64 112 L79.5 107.5 Z" fill={PAPER} />
      <circle cx="236" cy="112" r="36" fill="#F3E2B6" />
      <circle cx="236" cy="103" r="10" fill="#8F5F14" />
      <path d="M216 138 C 216 121, 256 121, 256 138 Z" fill="#8F5F14" />
      <path d="M124 90 C 150 52, 170 52, 196 90" stroke={G} strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M196 90 l-9 -1 M196 90 l-2 -9" stroke={G} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="130" y="124" width="60" height="48" rx="10" fill={PAPER} stroke={LINE} />
      <rect x="140" y="136" width="40" height="5" rx="2.5" fill={BAR} />
      <rect x="140" y="147" width="30" height="5" rx="2.5" fill={BAR} />
      <rect x="140" y="158" width="36" height="5" rx="2.5" fill={G200} />
    </svg>
  );
}

export function FlowIllustration({ className }: { className?: string }) {
  const sys = [
    { y: 40, label: 'Orders' },
    { y: 118, label: 'Billing' },
    { y: 196, label: 'Customer records' },
  ];
  return (
    <svg viewBox="0 0 720 320" fill="none" className={className} role="img" aria-label="Customers talk to Lumina, which acts in your systems and hands off to your team">
      {/* host site */}
      <rect x="16" y="96" width="168" height="130" rx="16" fill={PAPER} stroke={LINE} />
      <rect x="16" y="96" width="168" height="26" rx="16" fill={CREAM} />
      <circle cx="34" cy="109" r="3.5" fill={BAR} />
      <circle cx="46" cy="109" r="3.5" fill={BAR} />
      <rect x="84" y="150" width="86" height="28" rx="12" fill={G} />
      <rect x="30" y="186" width="74" height="26" rx="12" fill={CREAM} />
      <text x="100" y="250" textAnchor="middle" fontSize="16" fill="#4A4A43" fontFamily="var(--font-sans)">Your website</text>

      {/* connectors */}
      <path d="M184 161 H296" stroke={G} strokeWidth="1.5" strokeDasharray="5 5" />
      {sys.map((s) => (
        <path key={s.label} d={`M424 161 C 480 161, 480 ${s.y + 22}, 520 ${s.y + 22}`} stroke={G} strokeWidth="1.5" strokeDasharray="5 5" />
      ))}
      <path d="M360 214 V262" stroke={AMBER} strokeWidth="1.5" strokeDasharray="5 5" />

      {/* core */}
      <circle cx="360" cy="161" r="92" stroke={G100} strokeWidth="1" />
      <circle cx="360" cy="161" r="76" stroke={G200} strokeWidth="1" opacity=".7" />
      <circle cx="360" cy="161" r="56" fill={G} />
      <path d="M360 129 L367.5 153.5 L392 161 L367.5 168.5 L360 193 L352.5 168.5 L328 161 L352.5 153.5 Z" fill={PAPER} />
      <text x="360" y="24" textAnchor="middle" fontSize="16" fill="#4A4A43" fontFamily="var(--font-sans)">Lumina</text>

      {/* systems */}
      {sys.map((s) => (
        <g key={s.label}>
          <rect x="520" y={s.y} width="190" height="44" rx="14" fill={PAPER} stroke={LINE} />
          <circle cx="542" cy={s.y + 22} r="6" fill={G200} />
          <text x="558" y={s.y + 28} fontSize="16" fill="#1A1A17" fontFamily="var(--font-sans)">{s.label}</text>
        </g>
      ))}

      {/* humans */}
      <rect x="240" y="262" width="240" height="44" rx="14" fill="#FBF3E1" stroke="#F3E2B6" />
      <text x="360" y="290" textAnchor="middle" fontSize="16" fill="#8F5F14" fontFamily="var(--font-sans)">Your team, when it matters</text>
    </svg>
  );
}

export function EmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 110" fill="none" className={className} aria-hidden>
      <circle cx="80" cy="56" r="46" fill={G100} opacity=".6" />
      <rect x="38" y="32" width="68" height="36" rx="12" fill={PAPER} stroke={LINE} />
      <rect x="48" y="44" width="40" height="5" rx="2.5" fill={BAR} />
      <rect x="48" y="54" width="26" height="5" rx="2.5" fill={BAR} />
      <rect x="82" y="62" width="48" height="28" rx="10" fill={G} />
      <rect x="92" y="72" width="28" height="5" rx="2.5" fill={G200} />
    </svg>
  );
}
