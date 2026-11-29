import { motion } from "framer-motion";
import { ArrowLeftRight, ShoppingBag, PiggyBank, Server, Send, LineChart } from "lucide-react";

const uses = [
  { icon: ArrowLeftRight, title: "DEX LIQUIDITY", desc: "Deep crUSD pairs on SunSwap and every major Tron DEX. Swap, provide liquidity, farm — all at peg.", metric: "40+ POOLS" },
  { icon: Send, title: "REMITTANCE", desc: "Cross-border value transfer that lands in 3 seconds and costs a fraction of a cent.", metric: "180+ COUNTRIES" },
  { icon: PiggyBank, title: "YIELD VAULTS", desc: "Auto-compounding crUSD strategies on JustLend — your dollars don't sleep, they work.", metric: "8.4% BASE APR" },
  { icon: ShoppingBag, title: "MERCHANT PAYMENTS", desc: "Point-of-sale settlement for thousands of Tron merchants. Instant, final, irreversible.", metric: "12K+ MERCHANTS" },
  { icon: Server, title: "CDP COLLATERAL", desc: "Post crUSD as rock-solid collateral across lending markets — no liquidation volatility.", metric: "0 LIQ SWINGS" },
  { icon: LineChart, title: "TREASURY ASSET", desc: "DAOs and protocols park operating budgets in crUSD — stable, productive, on-chain.", metric: "$90M DAO TVL" },
];

const partners = ["SUNSWAP", "JUSTLEND", "TRONSCAN", "POLONIEX", "MEXC", "HTX", "APESWAP", "JUSTSTABLES", "TRONLINK", "BITFINEX", "OKX", "SUN.IO"];

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute bottom-0 left-1/3 w-[36vw] h-[36vw] rounded-full bg-crimson/6 blur-[130px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">06 / ECOSYSTEM</div>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
              A DOLLAR THAT
              <span className="block text-stroke-red">LIVES EVERYWHERE.</span>
            </h2>
          </div>
          <p className="max-w-sm text-mute leading-relaxed text-[15px]">
            From DeFi primitives to point-of-sale terminals — crUSD is wired into
            the arteries of the Tron economy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {uses.map((u, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group relative glass rounded-2xl p-7 hover:bg-panel transition-all duration-500 hover:-translate-y-1.5"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-11 h-11 rounded-xl glass-red flex items-center justify-center">
                  <u.icon className="w-5 h-5 text-crimson" strokeWidth={1.6} />
                </div>
                <span className="font-mono text-[9px] tracking-[0.18em] text-crimson-soft border border-crimson/25 rounded-full px-2.5 py-1">
                  {u.metric}
                </span>
              </div>
              <h3 className="font-display font-bold text-[15px] tracking-wide mb-2.5">{u.title}</h3>
              <p className="text-mute text-[13.5px] leading-relaxed">{u.desc}</p>
              <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-crimson/0 via-crimson/60 to-crimson/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* partners marquee */}
      <div className="relative border-y border-white/6 py-8 bg-abyss/50">
        <div className="font-mono text-[10px] tracking-[0.3em] text-dim text-center mb-6">INTEGRATED ACROSS THE TRON UNIVERSE</div>
        <div className="overflow-hidden mask-fade-x">
          <div className="flex animate-marquee-slow">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0">
                {partners.map((p) => (
                  <div key={`${dup}-${p}`} className="flex items-center gap-3 px-10 shrink-0">
                    <span className="w-1.5 h-1.5 rotate-45 bg-crimson/50" />
                    <span className="font-display font-semibold text-lg tracking-wide text-mute hover:text-ice transition-colors">{p}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
