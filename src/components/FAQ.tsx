import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What is COREUSD (crUSD)?",
    a: "COREUSD is a TRC-20 stablecoin pegged 1:1 to the US Dollar, issued natively on the Tron network. Every crUSD is backed by at least $1.18 of diversified collateral held in transparent, on-chain reserve contracts, making it over-collateralized by design.",
  },
  {
    q: "How does crUSD maintain its $1.00 peg?",
    a: "Three reinforcing mechanisms: (1) deterministic 1:1 mint and redemption against collateral, (2) a 118%+ collateralized reserve buffer that absorbs shocks, and (3) open arbitrage — any deviation from peg creates an immediate profit opportunity that traders close within a single 3-second block window.",
  },
  {
    q: "What collateral backs crUSD?",
    a: "The reserve basket holds USDT (Tron-native), staked TRX positions generating yield, and short-duration liquid treasuries. Composition and total value are attested on-chain every block and viewable on the public reserve dashboard.",
  },
  {
    q: "How do I mint or redeem crUSD?",
    a: "Interact directly with the gate contract via TronLink or any Tron wallet: deposit USDT (or wrapped staked TRX) and receive crUSD at 1:1 minus a flat 0.08% fee. Redemption burns crUSD and returns underlying collateral — both settle in approximately 3 seconds.",
  },
  {
    q: "Is crUSD safe? Has it been audited?",
    a: "The gate, vault, and oracle contracts have been audited by two independent firms with zero outstanding critical findings. Audit reports are published alongside the open-source contracts. Additionally, the over-collateralization buffer means even a 15% collateral drawdown would not impair the peg.",
  },
  {
    q: "What are the fees?",
    a: "A flat 0.08% gate fee on mint and redemption — that's it. Tron network fees average under $0.001 per transfer. There are no management fees, transfer fees, or hidden costs of any kind.",
  },
  {
    q: "Which wallets and exchanges support crUSD?",
    a: "Any TRC-20 compatible wallet (TronLink, Ledger, Ledger Live, SafePal) natively supports crUSD. It's listed on major Tron DEXs including SunSwap, and integrated with JustLend, JustStables, and a growing roster of CEXs.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">08 / QUESTIONS</div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
            ASK THE
            <span className="block text-stroke-red">PROTOCOL.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.04 }}
                className={`glass rounded-2xl overflow-hidden transition-colors duration-500 ${isOpen ? "border-crimson/30 bg-crimson/5" : ""}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-6 sm:px-8 py-5 sm:py-6 text-left group"
                >
                  <span className="flex items-center gap-5">
                    <span className="font-mono text-[11px] text-crimson hidden sm:block">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display font-semibold text-[15px] sm:text-base tracking-wide group-hover:text-crimson-soft transition-colors">
                      {f.q}
                    </span>
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                      isOpen ? "bg-crimson border-crimson text-white" : "border-white/15 text-mute group-hover:border-white/40"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="px-6 sm:px-8 pb-6 sm:pl-[68px] sm:pr-8 text-mute text-[14px] leading-relaxed max-w-2xl">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
