import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Crosshair, RefreshCcw, Scale, Landmark } from "lucide-react";

/* deterministic pseudo-random generator so data is stable across renders */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function genSeries(seed: number, n: number, amp: number) {
  const rnd = seeded(seed);
  const pts: number[] = [];
  let drift = 0;
  for (let i = 0; i < n; i++) {
    drift = drift * 0.92 + (rnd() - 0.5) * amp;
    const mean = 1 + (rnd() - 0.5) * 0.0006;
    pts.push(mean + drift * 0.4);
  }
  return pts;
}

const RANGES = {
  "24H": { seed: 7, n: 48, amp: 0.0022, label: (i: number) => `${String(24 - Math.floor(i / 2)).padStart(2, "0")}:00` },
  "7D": { seed: 23, n: 56, amp: 0.0032, label: (i: number) => `D${Math.floor(i / 8) + 1}` },
  "30D": { seed: 91, n: 60, amp: 0.0042, label: (i: number) => `D${Math.floor(i / 2) + 1}` },
  "1Y": { seed: 404, n: 52, amp: 0.0058, label: (i: number) => `W${i + 1}` },
} as const;

type RangeKey = keyof typeof RANGES;

const W = 800;
const H = 300;
const PAD = { t: 18, r: 10, b: 26, l: 54 };

function smoothPath(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export default function PegSection() {
  const [range, setRange] = useState<RangeKey>("24H");
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-120px" });

  const cfg = RANGES[range];
  const series = useMemo(() => genSeries(cfg.seed, cfg.n, cfg.amp), [cfg]);

  const yMin = 1 - 0.006;
  const yMax = 1 + 0.006;
  const points = series.map((v, i) => ({
    x: PAD.l + (i / (series.length - 1)) * (W - PAD.l - PAD.r),
    y: PAD.t + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b),
    v,
  }));

  const linePath = useMemo(() => smoothPath(points), [points]);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${H - PAD.b} L ${PAD.l} ${H - PAD.b} Z`;

  const gridVals = [1.006, 1.004, 1.002, 1.0, 0.998, 0.996, 0.994];

  const onMove = (e: React.MouseEvent) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((x - PAD.l) / (W - PAD.l - PAD.r)) * (points.length - 1));
    setHover(Math.max(0, Math.min(points.length - 1, idx)));
  };

  const last = points[points.length - 1];
  const hovered = hover !== null ? points[hover] : null;

  return (
    <section id="peg" className="relative py-28 sm:py-36 bg-abyss/60 border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute top-1/3 left-[-15%] w-[40vw] h-[40vw] rounded-full bg-crimson/7 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.4fr] gap-12 lg:gap-16 items-start">
          {/* left copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-32"
          >
            <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">02 / PEG INTEGRITY</div>
            <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1.04]">
              GLUED TO
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-crimson to-gold">THE DOLLAR.</span>
            </h2>
            <p className="mt-6 text-mute leading-relaxed max-w-md">
              crUSD holds its $1.00 peg through hard monetary engineering — not
              promises. Every deviation is arbitraged back within a single block
              window by the protocol's deterministic mint and redeem gates.
            </p>

            <div className="mt-10 space-y-5">
              {[
                { icon: RefreshCcw, t: "MINT / REDEEM ARBITRAGE", d: "1:1 issuance against USDT & TRX collateral at the protocol gate. Above peg? Mint & sell. Below? Redeem & buy." },
                { icon: Scale, t: "OVER-COLLATERALIZED 118%", d: "A diversified reserve basket of USDT, TRX staked positions and liquid treasuries absorbs volatility shocks." },
                { icon: Landmark, t: "TRANSPARENT ORACLES", d: "Dual price feeds with median consensus. Every reserve attestation is published on-chain, every block." },
              ].map((m, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="shrink-0 w-10 h-10 rounded-lg glass-red flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <m.icon className="w-4.5 h-4.5 text-crimson" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[0.18em] text-ice font-semibold">{m.t}</div>
                    <div className="text-mute text-[13.5px] mt-1 leading-relaxed">{m.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* chart card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-2xl p-5 sm:p-7 relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-dim">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                  crUSD / USD — LIVE PEG FEED
                </div>
                <div className="mt-2 font-mono font-bold text-3xl text-ice">
                  ${(hovered ? hovered.v : last.v).toFixed(4)}
                  <span className={`ml-3 text-sm font-semibold ${(hovered ?? last).v >= 1 ? "text-emerald-400" : "text-crimson"}`}>
                    {((hovered ?? last).v - 1 >= 0 ? "+" : "") + (((hovered ?? last).v - 1) * 100).toFixed(3)}%
                  </span>
                </div>
                {hover !== null && (
                  <div className="mt-1 font-mono text-[11px] text-crimson">{cfg.label(hover)}</div>
                )}
              </div>
              <div className="flex gap-1.5">
                {(Object.keys(RANGES) as RangeKey[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`font-mono text-[11px] tracking-wider px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                      range === r ? "bg-crimson text-white shadow-[0_0_18px_rgba(255,32,50,0.4)]" : "border border-white/10 text-mute hover:text-ice hover:border-white/25"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className="w-full h-auto touch-none"
              onMouseMove={onMove}
              onMouseLeave={() => setHover(null)}
            >
              <defs>
                <linearGradient id="pegFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff2032" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#ff2032" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="pegLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff2032" />
                  <stop offset="60%" stopColor="#ff5a66" />
                  <stop offset="100%" stopColor="#f0b35c" />
                </linearGradient>
              </defs>

              {/* grid */}
              {gridVals.map((g) => {
                const y = PAD.t + (1 - (g - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);
                const isPeg = Math.abs(g - 1) < 0.0001;
                return (
                  <g key={g}>
                    <line x1={PAD.l} x2={W - PAD.r} y1={y} y2={y} stroke={isPeg ? "rgba(255,32,50,0.5)" : "rgba(255,255,255,0.05)"} strokeDasharray={isPeg ? "5 5" : ""} strokeWidth="1" />
                    <text x={PAD.l - 10} y={y + 4} textAnchor="end" className="fill-dim" fontSize="10" fontFamily="JetBrains Mono">
                      {g.toFixed(3)}
                    </text>
                  </g>
                );
              })}

              {/* peg corridor */}
              <rect x={PAD.l} y={PAD.t + (1 - (1.003 - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b)} width={W - PAD.l - PAD.r} height={(0.006 / (yMax - yMin)) * (H - PAD.t - PAD.b)} fill="rgba(52,211,153,0.05)" />
              <text x={W - PAD.r - 4} y={PAD.t + 12} textAnchor="end" fill="rgba(52,211,153,0.55)" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="2">
                HEALTHY CORRIDOR
              </text>

              {/* area + line */}
              {inView && (
                <>
                  <motion.path d={areaPath} fill="url(#pegFill)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.8 }} />
                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="url(#pegLine)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
                  />
                </>
              )}

              {/* last point */}
              {inView && (
                <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.2, duration: 0.4 }}>
                  <circle cx={last.x} cy={last.y} r="12" fill="rgba(255,32,50,0.15)" />
                  <circle cx={last.x} cy={last.y} r="5" fill="#ff2032" stroke="#fff" strokeWidth="1.5" />
                </motion.g>
              )}

              {/* crosshair */}
              {hovered && (
                <g>
                  <line x1={hovered.x} x2={hovered.x} y1={PAD.t} y2={H - PAD.b} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                  <circle cx={hovered.x} cy={hovered.y} r="4" fill="#fff" />
                  <rect x={Math.min(hovered.x + 12, W - 120)} y={hovered.y - 30} width="108" height="24" rx="6" fill="#101017" stroke="rgba(255,255,255,0.12)" />
                  <text x={Math.min(hovered.x + 66, W - 66)} y={hovered.y - 14} textAnchor="middle" fill="#f5f5f7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="600">
                    ${hovered.v.toFixed(4)}
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-4 flex items-center justify-between font-mono text-[10px] text-dim">
              <div className="flex items-center gap-2">
                <Crosshair className="w-3 h-3" />
                HOVER THE CHART TO INSPECT
              </div>
              <div>FEED: TRON MAINNET · ORACLE MEDIAN</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
