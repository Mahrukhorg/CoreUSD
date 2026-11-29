import { motion } from "framer-motion";
import { Vault, Coins, Zap, ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Vault,
    title: "DEPOSIT COLLATERAL",
    desc: "Lock USDT or staked TRX into the COREUSD vault. Reserves are held in a transparent, on-chain treasury contract — attested per block, withdrawable by nobody but the redemption gate.",
    tags: ["USDT", "STAKED TRX", "TREASURIES"],
  },
  {
    num: "02",
    icon: Coins,
    title: "MINT crUSD",
    desc: "The gate issues crUSD 1:1 against your collateral, minus a flat 0.08% fee that flows into the surplus buffer. Minting is permissionless — no whitelist, no KYC gate, pure code.",
    tags: ["1:1 PEG", "TRC-20", "3s FINALITY"],
  },
  {
    num: "03",
    icon: Zap,
    title: "SPEND & REDEEM",
    desc: "Move crUSD across the Tron ecosystem at blistering speed — then burn it back through the gate for underlying collateral whenever you want. The peg is enforced by arbitrage, enforced by code.",
    tags: ["DEXs", "PAYMENTS", "REDEMPTION"],
  },
];

export default function Protocol() {
  return (
    <section id="protocol" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute top-0 right-0 w-[36vw] h-[36vw] rounded-full bg-gold/5 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">04 / THE PROTOCOL</div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
            THREE MOVES.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-crimson via-crimson-soft to-gold">ONE DOLLAR.</span>
          </h2>
          <p className="mt-6 text-mute leading-relaxed">
            A stablecoin is only as strong as the machinery behind it. COREUSD runs
            on a minimal, auditable loop — no governance theater, no hidden levers.
          </p>
        </motion.div>

        <div className="relative grid md:grid-cols-3 gap-6">
          {/* connector */}
          <div className="hidden md:block absolute top-[52px] left-[16%] right-[16%] h-px bg-gradient-to-r from-crimson/0 via-crimson/40 to-crimson/0" />

          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative glass rounded-2xl p-8 hover:border-crimson/30 transition-colors duration-500 overflow-hidden"
            >
              <div className="absolute -top-10 -right-6 font-display font-black text-[120px] leading-none text-white/3 group-hover:text-crimson/8 transition-colors duration-700 select-none">
                {s.num}
              </div>

              <div className="relative">
                <div className="w-14 h-14 rounded-2xl glass-red flex items-center justify-center mb-7 group-hover:shadow-[0_0_25px_rgba(255,32,50,0.35)] transition-shadow duration-500">
                  <s.icon className="w-6 h-6 text-crimson" strokeWidth={1.6} />
                </div>
                <div className="font-mono text-[10px] tracking-[0.3em] text-crimson mb-2">STEP {s.num}</div>
                <h3 className="font-display font-bold text-xl tracking-tight mb-4">{s.title}</h3>
                <p className="text-mute text-[14px] leading-relaxed">{s.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="font-mono text-[9px] tracking-[0.15em] text-mute border border-white/10 rounded-full px-3 py-1">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {i < 2 && (
                <ArrowRight className="hidden md:block absolute top-[46px] -right-[18px] z-10 w-4 h-4 text-crimson bg-void rounded-full p-0.5" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
