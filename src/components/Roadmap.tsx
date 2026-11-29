import { motion } from "framer-motion";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

const phases = [
  {
    tag: "PHASE 01 · COMPLETE",
    status: "done",
    date: "Q2 2024",
    title: "GENESIS",
    items: ["Whitepaper & economic model", "Trail of Bits & Hacken audits", "Gate contract deployment on Tron mainnet"],
  },
  {
    tag: "PHASE 02 · COMPLETE",
    status: "done",
    date: "Q3 2024",
    title: "IGNITION",
    items: ["First 100M crUSD minted", "SunSwap & JustLend integrations", "Reserve attestation dashboard live"],
  },
  {
    tag: "PHASE 03 · IN PROGRESS",
    status: "active",
    date: "2025",
    title: "ACCELERATION",
    items: ["500M crUSD circulating target", "Tier-1 exchange listings", "Yield vaults with auto-compounding", "Merchant POS SDK release"],
  },
  {
    tag: "PHASE 04 · QUEUED",
    status: "todo",
    date: "2026",
    title: "EXPANSION",
    items: ["Cross-chain bridges (ETH, BSC, TON)", "1B crUSD circulation", "Institutional redemption desk", "CORE governance token airdrop"],
  },
];

const StatusIcon = ({ status }: { status: string }) => {
  if (status === "done") return <CheckCircle2 className="w-5 h-5 text-emerald-400" strokeWidth={1.8} />;
  if (status === "active") return <Loader2 className="w-5 h-5 text-crimson animate-spin" style={{ animationDuration: "3s" }} strokeWidth={1.8} />;
  return <Circle className="w-5 h-5 text-dim" strokeWidth={1.8} />;
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-28 sm:py-36 bg-abyss/60 border-y border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[30vw] h-[30vw] rounded-full bg-crimson/6 blur-[120px]" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-18"
        >
          <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">07 / TRAJECTORY</div>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.02]">
            THE ROAD TO
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-crimson to-gold">A BILLION.</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-400/50 via-crimson/50 to-white/10 md:-translate-x-1/2" />

          <div className="space-y-14">
            {phases.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[&>*:first-child]:col-start-2" : ""
                }`}
              >
                {/* node */}
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-1 w-14 h-14 rounded-full glass-red flex items-center justify-center z-10 shadow-[0_0_25px_rgba(255,32,50,0.25)]">
                  <StatusIcon status={p.status} />
                </div>

                <div className={`pl-20 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-4" : ""}`}>
                  <div className="font-mono text-[10px] tracking-[0.25em] text-crimson mb-2">{p.tag}</div>
                  <div className="font-mono text-[11px] text-dim mb-1">{p.date}</div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl tracking-tight">{p.title}</h3>
                </div>

                <div className={`pl-20 md:pl-0 ${i % 2 === 1 ? "md:pr-4" : "md:pl-4"}`}>
                  <ul className="space-y-2.5">
                    {p.items.map((it, j) => (
                      <li key={j} className="flex items-center gap-3 text-[14px] text-mute">
                        <span className={`w-1 h-1 rounded-full shrink-0 ${p.status === "todo" ? "bg-dim" : "bg-crimson"}`} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
