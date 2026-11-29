import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Activity, Layers, Users, Gauge, Vault, Timer } from "lucide-react";

function Counter({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 2200;
    const start = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const stats = [
  { icon: Layers, label: "CIRCULATING SUPPLY", value: 712.4, prefix: "$", suffix: "M", decimals: 1, note: "712.4M crUSD live on TRON" },
  { icon: Vault, label: "TOTAL VALUE LOCKED", value: 842.4, prefix: "$", suffix: "M", decimals: 1, note: "Diversified reserve basket" },
  { icon: Gauge, label: "COLLATERAL RATIO", value: 118.4, suffix: "%", decimals: 1, note: "Over-collateralized, always" },
  { icon: Users, label: "UNIQUE HOLDERS", value: 128547, decimals: 0, note: "Wallets holding crUSD" },
  { icon: Activity, label: "24H TRANSFERS", value: 4.2, suffix: "M", decimals: 1, note: "Value settled on-chain" },
  { icon: Timer, label: "AVG SETTLEMENT", value: 3.0, suffix: "s", decimals: 1, note: "Tron block finality" },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">01 / BY THE NUMBERS</div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
              THE STATE OF
              <span className="block text-stroke-red">THE PEG.</span>
            </h2>
          </div>
          <p className="max-w-sm text-mute leading-relaxed text-[15px]">
            Real-time protocol telemetry from the COREUSD reserve engine,
            audited and verifiable on the Tron blockchain at every block.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-abyss p-8 sm:p-10 hover:bg-panel transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-crimson group-hover:w-full transition-all duration-700" />
              <s.icon className="w-5 h-5 text-crimson mb-6" strokeWidth={1.5} />
              <div className="font-mono text-[10px] tracking-[0.22em] text-dim mb-2">{s.label}</div>
              <div className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ice">
                <Counter to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-[13px] text-mute">{s.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
