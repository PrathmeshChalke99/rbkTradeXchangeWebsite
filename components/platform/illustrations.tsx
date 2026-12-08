import { cn } from "@/lib/utils";

/**
 * Glossy 3D-style spot illustrations: a soft pastel blob with a few rounded, shaded objects on it.
 * Pure SVG (no images), so they stay sharp at any size and load instantly.
 * Each one is 200x200; size it with a height/width class.
 */
export type IllName =
  | "network"
  | "docs"
  | "pay"
  | "fta"
  | "growth"
  | "factory"
  | "store"
  | "tech"
  | "building";

const BLOB =
  "M100 14 C152 8 190 46 184 100 C178 152 142 188 96 184 C46 180 12 142 18 92 C24 48 52 20 100 14Z";

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-sheet`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e6eefb" />
      </linearGradient>
      <linearGradient id={`${p}-gold`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="1" stopColor="#f5a524" />
      </linearGradient>
      <linearGradient id={`${p}-green`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4fd69c" />
        <stop offset="1" stopColor="#12a574" />
      </linearGradient>
      <linearGradient id={`${p}-blue`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5aa6ff" />
        <stop offset="1" stopColor="#1d5fd6" />
      </linearGradient>
      <linearGradient id={`${p}-coral`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffa58f" />
        <stop offset="1" stopColor="#ee6a4c" />
      </linearGradient>
      <linearGradient id={`${p}-navy`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2c5aa8" />
        <stop offset="1" stopColor="#0a2a63" />
      </linearGradient>
      <filter id={`${p}-sh`} x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#022350" floodOpacity="0.2" />
      </filter>
    </defs>
  );
}

function Blob({ p, a, b }: { p: string; a: string; b: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}-blob`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <path d={BLOB} fill={`url(#${p}-blob)`} />
    </>
  );
}

/** a white rounded sheet with a few text lines */
function Sheet({
  p,
  x,
  y,
  w = 70,
  h = 90,
  rot = 0,
  lines = 3,
  bar = "#3b5bdb",
}: {
  p: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  lines?: number;
  bar?: string;
}) {
  return (
    <g transform={`rotate(${rot} ${x + w / 2} ${y + h / 2})`} filter={`url(#${p}-sh)`}>
      <rect x={x} y={y} width={w} height={h} rx="9" fill={`url(#${p}-sheet)`} />
      <rect x={x + 9} y={y + 11} width={w * 0.5} height="6" rx="3" fill={bar} opacity="0.85" />
      {Array.from({ length: lines }).map((_, i) => (
        <rect
          key={i}
          x={x + 9}
          y={y + 26 + i * 11}
          width={w - 18 - (i % 2) * 14}
          height="5"
          rx="2.5"
          fill="#c9d6ec"
        />
      ))}
    </g>
  );
}

function Coin({
  p,
  cx,
  cy,
  r = 18,
  grad = "gold",
  label,
  fill = "#fff",
}: {
  p: string;
  cx: number;
  cy: number;
  r?: number;
  grad?: "gold" | "green" | "coral" | "blue";
  label?: string;
  fill?: string;
}) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${p}-${grad})`} />
      <circle cx={cx} cy={cy} r={r - 4} fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" />
      <ellipse cx={cx - r * 0.3} cy={cy - r * 0.45} rx={r * 0.38} ry={r * 0.2} fill="#fff" opacity="0.4" />
      {label && (
        <text
          x={cx}
          y={cy + r * 0.34}
          textAnchor="middle"
          fontSize={r * 1.05}
          fontWeight="800"
          fill={fill}
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
      )}
    </g>
  );
}

function Tile({
  p,
  x,
  y,
  s = 34,
  grad,
  children,
}: {
  p: string;
  x: number;
  y: number;
  s?: number;
  grad: "blue" | "green" | "coral" | "navy";
  children?: React.ReactNode;
}) {
  return (
    <g filter={`url(#${p}-sh)`}>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.3} fill={`url(#${p}-${grad})`} />
      <rect x={x + 3} y={y + 3} width={s - 6} height={s * 0.38} rx={s * 0.2} fill="#fff" opacity="0.22" />
      {children}
    </g>
  );
}

function Check({ x, y, p }: { x: number; y: number; p: string }) {
  return (
    <g>
      <rect x={x} y={y} width="16" height="16" rx="5" fill={`url(#${p}-green)`} />
      <path d={`M${x + 4} ${y + 8.5} l3 3 l6 -6.5`} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Scene({ name }: { name: IllName }) {
  const p = `ill-${name}`;
  switch (name) {
    case "fta":
      return (
        <>
          <Blob p={p} a="#e3f8ec" b="#c4efd9" />
          <Defs p={p} />
          <Sheet p={p} x={44} y={36} w={96} h={118} rot={-3} lines={0} bar="#fff" />
          <text x="92" y="68" textAnchor="middle" fontSize="19" fontWeight="800" fill="#1d5fd6" fontFamily="system-ui, sans-serif">
            FTA
          </text>
          <rect x="60" y="78" width="64" height="5" rx="2.5" fill="#9ec3f7" />
          <Check p={p} x={58} y={94} />
          <rect x="80" y="99" width="44" height="5" rx="2.5" fill="#c9d6ec" />
          <Check p={p} x={58} y={118} />
          <rect x="80" y="123" width="44" height="5" rx="2.5" fill="#c9d6ec" />
          <Coin p={p} cx={142} cy={132} r={27} grad="green" label="%" />
        </>
      );
    case "growth":
      return (
        <>
          <Blob p={p} a="#fff4d6" b="#ffe7a8" />
          <Defs p={p} />
          <rect x="116" y="70" width="18" height="74" rx="4" fill={`url(#${p}-green)`} filter={`url(#${p}-sh)`} />
          <rect x="140" y="50" width="18" height="94" rx="4" fill={`url(#${p}-green)`} filter={`url(#${p}-sh)`} />
          <path d="M44 120 C74 112 96 92 120 66 L146 40" fill="none" stroke="#f5a524" strokeWidth="6" strokeLinecap="round" />
          <path d="M132 36 L152 36 L152 56" fill="none" stroke="#f5a524" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx="66" cy={146 - i * 9} rx="22" ry="8" fill={`url(#${p}-gold)`} stroke="#fff" strokeOpacity="0.5" />
          ))}
          {[0, 1].map((i) => (
            <ellipse key={i} cx="96" cy={152 - i * 9} rx="20" ry="7.5" fill={`url(#${p}-gold)`} stroke="#fff" strokeOpacity="0.5" />
          ))}
          <Coin p={p} cx={122} cy={150} r={26} grad="gold" label="%" fill="#fff" />
        </>
      );
    case "network":
      return (
        <>
          <Blob p={p} a="#e1efff" b="#c3dcff" />
          <Defs p={p} />
          <g stroke="#7fb0ee" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 7">
            <path d="M100 100 L52 56" />
            <path d="M100 100 L150 52" />
            <path d="M100 100 L156 132" />
            <path d="M100 100 L48 140" />
          </g>
          <Tile p={p} x={34} y={38} s={34} grad="green">
            <circle cx="51" cy="50" r="5" fill="#fff" />
            <path d="M41 66 q10 -12 20 0" fill="#fff" />
          </Tile>
          <Tile p={p} x={134} y={34} s={34} grad="coral">
            <circle cx="151" cy="46" r="5" fill="#fff" />
            <path d="M141 62 q10 -12 20 0" fill="#fff" />
          </Tile>
          <Tile p={p} x={140} y={116} s={34} grad="navy">
            <circle cx="157" cy="128" r="5" fill="#fff" />
            <path d="M147 144 q10 -12 20 0" fill="#fff" />
          </Tile>
          <Tile p={p} x={30} y={124} s={34} grad="blue">
            <circle cx="47" cy="136" r="5" fill="#fff" />
            <path d="M37 152 q10 -12 20 0" fill="#fff" />
          </Tile>
          <circle cx="100" cy="100" r="30" fill={`url(#${p}-sheet)`} filter={`url(#${p}-sh)`} />
          <circle cx="100" cy="100" r="22" fill={`url(#${p}-blue)`} />
          <circle cx="100" cy="94" r="6" fill="#fff" />
          <path d="M88 112 q12 -15 24 0" fill="#fff" />
        </>
      );
    case "docs":
      return (
        <>
          <Blob p={p} a="#e1efff" b="#bcd6fb" />
          <Defs p={p} />
          <Sheet p={p} x={36} y={46} w={72} h={96} rot={-10} lines={3} bar="#9ec3f7" />
          <Sheet p={p} x={64} y={38} w={72} h={96} rot={-2} lines={3} bar="#6f9be8" />
          <Sheet p={p} x={92} y={42} w={74} h={100} rot={8} lines={3} bar="#3b5bdb" />
          <rect x="106" y="118" width="40" height="9" rx="4.5" fill={`url(#${p}-coral)`} transform="rotate(8 126 122)" />
          <Coin p={p} cx={64} cy={144} r={17} grad="green" label="✓" />
        </>
      );
    case "pay":
      return (
        <>
          <Blob p={p} a="#ffe9df" b="#ffd0bd" />
          <Defs p={p} />
          <g filter={`url(#${p}-sh)`} transform="rotate(-8 90 90)">
            <rect x="28" y="52" width="112" height="72" rx="12" fill={`url(#${p}-navy)`} />
            <rect x="28" y="68" width="112" height="14" fill="#fff" opacity="0.18" />
            <rect x="40" y="96" width="34" height="6" rx="3" fill="#fff" opacity="0.7" />
            <rect x="40" y="108" width="22" height="6" rx="3" fill="#fff" opacity="0.45" />
            <rect x="108" y="98" width="20" height="16" rx="4" fill={`url(#${p}-gold)`} />
          </g>
          <Coin p={p} cx={138} cy={128} r={30} grad="coral" label="₹" />
          <path d="M70 154 H112" stroke="#ee6a4c" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 8" />
          <path d="M108 148 L118 154 L108 160" fill="none" stroke="#ee6a4c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Coin p={p} cx={52} cy={152} r={15} grad="blue" label="$" />
        </>
      );
    case "factory":
      return (
        <>
          <Blob p={p} a="#dff3f0" b="#bfe8e1" />
          <Defs p={p} />
          <g filter={`url(#${p}-sh)`}>
            <rect x="44" y="84" width="112" height="62" rx="8" fill={`url(#${p}-sheet)`} />
            <path d="M44 100 L74 84 V100 L104 84 V100 L134 84 V100 H156 V84 H44Z" fill={`url(#${p}-blue)`} opacity="0" />
            <rect x="52" y="50" width="20" height="40" rx="4" fill={`url(#${p}-navy)`} />
            <rect x="80" y="62" width="20" height="28" rx="4" fill={`url(#${p}-blue)`} />
          </g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={58 + i * 32} y="104" width="22" height="16" rx="4" fill="#9ec3f7" />
          ))}
          <rect x="88" y="124" width="24" height="22" rx="4" fill={`url(#${p}-coral)`} />
          <circle cx="62" cy="40" r="8" fill="#fff" opacity="0.9" />
          <circle cx="76" cy="30" r="6" fill="#fff" opacity="0.7" />
          <Coin p={p} cx={150} cy={64} r={15} grad="gold" label="₹" />
        </>
      );
    case "store":
      return (
        <>
          <Blob p={p} a="#ffe9df" b="#ffd7c5" />
          <Defs p={p} />
          <g filter={`url(#${p}-sh)`}>
            <rect x="46" y="86" width="108" height="64" rx="8" fill={`url(#${p}-sheet)`} />
            <path d="M40 90 L52 52 H148 L160 90Z" fill={`url(#${p}-coral)`} />
          </g>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${52 + i * 25} 52 H${64 + i * 25} L${60 + i * 25} 90 H${48 + i * 25}Z`} fill="#fff" opacity="0.28" />
          ))}
          <rect x="60" y="102" width="34" height="48" rx="5" fill={`url(#${p}-navy)`} />
          <rect x="104" y="102" width="38" height="26" rx="5" fill="#9ec3f7" />
          <Coin p={p} cx={150} cy={50} r={16} grad="gold" label="₹" />
        </>
      );
    case "tech":
      return (
        <>
          <Blob p={p} a="#e1efff" b="#cddffb" />
          <Defs p={p} />
          <g stroke="#7fb0ee" strokeWidth="4" strokeLinecap="round">
            {[70, 90, 110, 130].map((v) => (
              <g key={v}>
                <path d={`M${v} 52 V66`} />
                <path d={`M${v} 134 V148`} />
                <path d={`M52 ${v} H66`} />
                <path d={`M134 ${v} H148`} />
              </g>
            ))}
          </g>
          <rect x="62" y="62" width="76" height="76" rx="14" fill={`url(#${p}-navy)`} filter={`url(#${p}-sh)`} />
          <rect x="66" y="66" width="68" height="26" rx="10" fill="#fff" opacity="0.14" />
          <rect x="80" y="80" width="40" height="40" rx="9" fill={`url(#${p}-blue)`} />
          <path d="M92 104 l6 6 l12 -14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Coin p={p} cx={150} cy={52} r={14} grad="coral" label="AI" />
        </>
      );
    case "building":
      return (
        <>
          <Blob p={p} a="#e1efff" b="#c7dbfb" />
          <Defs p={p} />
          <g filter={`url(#${p}-sh)`}>
            <rect x="56" y="48" width="48" height="104" rx="7" fill={`url(#${p}-navy)`} />
            <rect x="108" y="76" width="40" height="76" rx="7" fill={`url(#${p}-blue)`} />
          </g>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1].map((c) => (
              <rect key={`${r}${c}`} x={64 + c * 20} y={58 + r * 19} width="12" height="9" rx="2.5" fill="#fff" opacity="0.75" />
            )),
          )}
          {[0, 1, 2].map((r) => (
            <rect key={r} x="118" y={86 + r * 19} width="20" height="9" rx="2.5" fill="#fff" opacity="0.7" />
          ))}
          <Coin p={p} cx={150} cy={50} r={15} grad="gold" label="₹" />
        </>
      );
  }
}

export function Illustration({
  name,
  className,
}: {
  name: IllName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn("h-full w-auto", className)}
      role="presentation"
      aria-hidden
    >
      <Scene name={name} />
    </svg>
  );
}
