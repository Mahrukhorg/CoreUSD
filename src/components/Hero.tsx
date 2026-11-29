import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, ShieldCheck, Zap, FileText, TrendingUp } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yCoin = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative min-h-screen flex flex-col overflow-hidden noise">
      {/* backdrop */}
      <div className="absolute inset-0 grid-bg" />
      <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-[-10%] w-[55vw] h-[55vw] rounded-full bg-crimson/12 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-crimson/8 blur-[120px]" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-crimson/25 to-transparent" />
      </motion.div>

      {/* giant background word */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-display font-black text-[16vw] leading-none tracking-tighter text-stroke opacity-40 select-none pointer-events-none whitespace-nowrap">
        crUSD
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col justify-center pt-40 pb-28">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
          {/* left — copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
              className="inline-flex items-center gap-3 glass rounded-full pl-2 pr-5 py-2 mb-8"
            >
              <span className="flex items-center gap-1.5 bg-crimson/15 text-crimson font-mono text-[10px] tracking-[0.18em] px-3 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-crimson animate-pulse-dot" />
                TRON-NATIVE
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-mute uppercase">Over-collateralized · Yield-bearing</span>
            </motion.div>

            <h1 className="font-display font-black leading-[0.95] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 0.3 }}
                className="block text-[clamp(2.6rem,6.2vw,5.4rem)]"
              >
                DOLLAR STABILITY.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 0.42 }}
                className="block text-[clamp(2.6rem,6.2vw,5.4rem)] text-transparent bg-clip-text bg-gradient-to-r from-crimson via-crimson-soft to-gold animate-shimmer"
              >
                TRON SPEED.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.55 }}
              className="mt-8 max-w-xl text-mute text-lg leading-relaxed"
            >
              COREUSD is the hard-pegged stablecoin engineered for the Tron network —
              backed by a diversified reserve basket, settled in seconds, and secured
              by deterministic mint &amp; redemption. <span className="text-ice font-medium">One crUSD. One dollar. Zero compromise.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.68 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#app"
                className="group relative overflow-hidden bg-crimson text-white font-display font-semibold text-sm tracking-wide px-8 py-4 rounded-full transition-shadow duration-500 hover:shadow-[0_0_45px_rgba(255,32,50,0.5)]"
              >
                <span className="relative z-10">MINT crUSD</span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </a>
              <a
                href="#protocol"
                className="group flex items-center gap-2 border border-white/12 hover:border-crimson/50 text-ice font-display font-semibold text-sm tracking-wide px-8 py-4 rounded-full transition-all duration-300"
              >
                <FileText className="w-4 h-4 text-crimson" />
                READ WHITEPAPER
              </a>
            </motion.div>

            {/* live chips */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 0.8 }}
              className="mt-14 grid grid-cols-3 max-w-lg divide-x divide-white/8 border-y border-white/8"
            >
              {[
                { label: "PEG PRICE", value: "$1.0001", icon: TrendingUp, color: "text-emerald-400" },
                { label: "TVL BACKING", value: "$842M", icon: ShieldCheck, color: "text-crimson" },
                { label: "AVG SETTLEMENT", value: "3.0s", icon: Zap, color: "text-gold" },
              ].map((s, i) => (
                <div key={i} className={`px-4 py-4 ${i === 0 ? "pl-0" : ""} ${i === 2 ? "pr-0" : ""}`}>
                  <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.2em] text-dim">
                    <s.icon className={`w-3 h-3 ${s.color}`} />
                    {s.label}
                  </div>
                  <div className="font-mono font-semibold text-lg sm:text-xl mt-1.5 text-ice">{s.value}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* right — coin */}
          <motion.div style={{ y: yCoin }} className="relative hidden md:flex items-center justify-center h-[520px]">
            {/* orbit rings */}
            <div className="absolute w-[430px] h-[430px] rounded-full border border-white/6 animate-spin-slower">
              <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-crimson shadow-[0_0_12px_#ff2032]" />
            </div>
            <div className="absolute w-[330px] h-[330px] rounded-full border border-crimson/15" />
            <div className="absolute w-[520px] h-[520px] rounded-full border border-white/4" />

            {/* glow */}
            <div className="absolute w-[300px] h-[300px] rounded-full bg-crimson/20 blur-[90px]" />

            <motion.div
              initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.4, ease, delay: 0.5 }}
              className="relative animate-float"
            >
              <img
                src="/images/coin.png"
                alt="COREUSD crUSD coin"
                className="w-[320px] h-[320px] object-cover rounded-full shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
                draggable={false}
              />
              {/* scan line */}
              <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-crimson/70 to-transparent animate-scan" />
              </div>
            </motion.div>

            {/* floating cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease, delay: 1.1 }}
              className="absolute left-[-6%] top-[16%] glass rounded-xl px-4 py-3 animate-float"
              style={{ animationDelay: "-2s" }}
            >
              <div className="font-mono text-[9px] tracking-[0.2em] text-dim">COLLATERAL RATIO</div>
              <div className="font-mono font-bold text-xl text-emerald-400">118.4%</div>
              <div className="mt-1.5 w-24 h-1 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[72%] bg-gradient-to-r from-crimson to-emerald-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease, delay: 1.25 }}
              className="absolute right-[-4%] bottom-[14%] glass-red rounded-xl px-4 py-3 animate-float"
              style={{ animationDelay: "-4.5s" }}
            >
              <div className="font-mono text-[9px] tracking-[0.2em] text-crimson-soft">PEG DEVIATION 24H</div>
              <div className="font-mono font-bold text-xl text-ice">+0.01%</div>
              <div className="font-mono text-[10px] text-mute mt-0.5">Tightest on TRON</div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#stats"
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-dim hover:text-crimson transition-colors"
      >
        <span className="font-mono text-[9px] tracking-[0.3em]">SCROLL</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
