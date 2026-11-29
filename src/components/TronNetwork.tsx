import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Gauge, Layers3, Globe2, DollarSign, Lock } from "lucide-react";

const feats = [
  { icon: Gauge, stat: "3.0s", label: "BLOCK FINALITY", desc: "Tron finalizes blocks every 3 seconds — peg corrections settle before other chains even queue." },
  { icon: Cpu, stat: "2,000+", label: "TPS THROUGHPUT", desc: "Network-level capacity that keeps crUSD transfers sub-second even at peak congestion." },
  { icon: DollarSign, stat: "$0.001", label: "AVG FEE", desc: "Near-zero cost per transfer. Move a million dollars for less than a rounding error." },
  { icon: Layers3, stat: "$60B+", label: "USDT ON TRON", desc: "The deepest dollar liquidity pool of any chain. crUSD plugs directly into it." },
  { icon: Globe2, stat: "130M+", label: "NETWORK ACCOUNTS", desc: "One of the largest user bases in crypto — your crUSD is spendable everywhere." },
  { icon: Lock, stat: "DPoS", label: "27 VALIDATORS", desc: "Delegated proof-of-stake consensus — energy-efficient, battle-tested since 2018." },
];

export default function TronNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  return (
    <section id="network" ref={ref} className="relative py-28 sm:py-36 bg-abyss/60 border-y border-white/5 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden border border-white/8 aspect-[4/3.4]"
          >
            <motion.img
              src="/images/network.png"
              alt="Tron network visualization"
              style={{ y: imgY, scale: imgScale }}
              className="absolute inset-0 w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />
            <div className="absolute inset-0 grid-bg opacity-30" />

            {/* overlay hud */}
            <div className="absolute top-5 left-5 glass rounded-lg px-3.5 py-2 font-mono text-[10px] tracking-[0.2em] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
              TRON MAINNET · 58,204,119
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <div className="font-mono text-[9px] tracking-[0.25em] text-crimson">SETTLEMENT LAYER</div>
                <div className="font-display font-bold text-2xl mt-1">BUILT ON TRON</div>
              </div>
              <div className="font-mono text-[10px] text-mute text-right">
                SINCE 2018<br />ZERO HALTS
              </div>
            </div>
          </motion.div>

          {/* copy + features */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">05 / WHY TRON</div>
              <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1.04]">
                THE FASTEST
                <span className="block text-stroke-red">RAILS IN CRYPTO.</span>
              </h2>
              <p className="mt-6 text-mute leading-relaxed max-w-lg">
                A stablecoin is only as good as the network it moves on. Tron settles
                more dollar value than almost every other chain combined — crUSD was
                engineered natively for its rails, not ported as an afterthought.
              </p>
            </motion.div>

            <div className="mt-10 grid sm:grid-cols-2 gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/6">
              {feats.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.06 }}
                  className="bg-abyss p-6 hover:bg-panel transition-colors duration-500 group"
                >
                  <f.icon className="w-4.5 h-4.5 text-crimson mb-4" strokeWidth={1.6} />
                  <div className="font-display font-bold text-2xl tracking-tight text-ice group-hover:text-crimson-soft transition-colors duration-300">
                    {f.stat}
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.22em] text-dim mt-1">{f.label}</div>
                  <div className="text-mute text-[12.5px] mt-2.5 leading-relaxed">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
