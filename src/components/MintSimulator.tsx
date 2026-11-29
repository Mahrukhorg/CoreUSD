import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, Coins, Flame, ShieldCheck, ChevronRight } from "lucide-react";

const QUICK = [100, 1_000, 10_000, 100_000];
const FEE_BPS = 8; // 0.08%

function fmt(n: number, d = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export default function MintSimulator() {
  const [mode, setMode] = useState<"mint" | "redeem">("mint");
  const [amount, setAmount] = useState(5_000);

  const fee = (amount * FEE_BPS) / 10_000;
  const out = amount - fee;

  return (
    <section id="app" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vw] rounded-full bg-crimson/8 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-20 items-center">
          {/* copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-4">03 / THE GATE</div>
            <h2 className="font-display font-black text-4xl sm:text-5xl leading-[1.04]">
              MINT. SPEND.
              <span className="block text-stroke-red">REDEEM.</span>
            </h2>
            <p className="mt-6 text-mute leading-relaxed max-w-md">
              The COREUSD gate is a deterministic smart contract on Tron. Deposit
              collateral, receive crUSD at a 1:1 peg minus a flat protocol fee.
              Redeem anytime — no lockups, no gatekeeper, 3-second finality.
            </p>

            <div className="mt-10 space-y-3">
              {[
                "Non-custodial — you hold the keys, the contract holds the code",
                "Flat 0.08% gate fee funds the reserve surplus buffer",
                "Every mint & burn is verifiable on TRONSCAN in real time",
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-crimson mt-0.5 shrink-0" strokeWidth={1.8} />
                  <span className="text-[14px] text-mute">{t}</span>
                </div>
              ))}
            </div>

            <a href="#protocol" className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-crimson hover:text-crimson-soft transition-colors group">
              EXPLORE CONTRACT ARCHITECTURE
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* simulator */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-crimson/40 via-transparent to-gold/30 blur-[2px]" />
            <div className="relative glass rounded-3xl p-7 sm:p-9 bg-void/80">
              {/* mode switch */}
              <div className="flex items-center gap-2 p-1 rounded-full border border-white/10 bg-abyss w-fit mb-8">
                {(["mint", "redeem"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`relative px-6 py-2.5 rounded-full font-mono text-[11px] tracking-[0.18em] transition-colors duration-300 ${
                      mode === m ? "text-white" : "text-mute hover:text-ice"
                    }`}
                  >
                    {mode === m && (
                      <motion.span
                        layoutId="mode-pill"
                        className="absolute inset-0 bg-crimson rounded-full shadow-[0_0_20px_rgba(255,32,50,0.45)]"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {m === "mint" ? <Coins className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
                      {m.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>

              {/* input */}
              <div className="flex items-end justify-between mb-2">
                <label className="font-mono text-[10px] tracking-[0.22em] text-dim">
                  {mode === "mint" ? "YOU DEPOSIT (USDT)" : "YOU BURN (crUSD)"}
                </label>
                <div className="font-mono text-[10px] text-mute">
                  BALANCE: {mode === "mint" ? "48,200" : "12,940"}
                </div>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min={100}
                  max={100_000}
                  step={100}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none bg-white/10 cursor-pointer accent-crimson mb-5
                    [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5
                    [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-crimson
                    [&::-webkit-slider-thumb]:shadow-[0_0_16px_rgba(255,32,50,0.6)] [&::-webkit-slider-thumb]:cursor-grab"
                />
                <div className="absolute inset-x-0 -top-1 h-1.5 rounded-full bg-white/8 pointer-events-none" />
                <div
                  className="absolute top-0 left-0 h-1.5 rounded-full bg-gradient-to-r from-crimson to-crimson-soft pointer-events-none"
                  style={{ width: `${((amount - 100) / 99_900) * 100}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-2 mb-8">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    onClick={() => setAmount(q)}
                    className={`font-mono text-[11px] px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                      amount === q ? "border-crimson/60 text-crimson bg-crimson/10" : "border-white/10 text-mute hover:border-white/30 hover:text-ice"
                    }`}
                  >
                    ${q.toLocaleString()}
                  </button>
                ))}
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(100, Math.min(100_000, Number(e.target.value) || 0)))}
                  className="font-mono text-[12px] w-28 px-3 py-1.5 rounded-full border border-white/10 bg-abyss text-ice focus:border-crimson/60 outline-none"
                />
              </div>

              {/* output */}
              <div className="rounded-2xl border border-crimson/25 bg-crimson/5 p-6 mb-6">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-crimson-soft mb-2">
                  <span>{mode === "mint" ? "YOU RECEIVE (crUSD)" : "YOU RECEIVE (USDT)"}</span>
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                </div>
                <div className="font-mono font-bold text-4xl sm:text-5xl text-ice tracking-tight">
                  {fmt(out)}
                  <span className="ml-2 text-lg text-mute">{mode === "mint" ? "crUSD" : "USDT"}</span>
                </div>
              </div>

              {/* breakdown */}
              <div className="space-y-2.5 font-mono text-[12px]">
                {[
                  ["GATE FEE (0.08%)", `− $${fmt(fee)}`],
                  ["NETWORK FEE (TRON)", "$0.0011"],
                  ["SETTLEMENT", "≈ 3 seconds"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-mute">
                    <span>{k}</span>
                    <span className="text-ice">{v}</span>
                  </div>
                ))}
                <div className="pt-3 border-t border-white/8 flex justify-between items-center">
                  <span className="text-mute">PEG GUARANTEE</span>
                  <span className="text-emerald-400 font-semibold">1:1 DETERMINISTIC</span>
                </div>
              </div>

              <button className="group relative mt-8 w-full overflow-hidden bg-crimson hover:bg-crimson-soft text-white font-display font-bold tracking-wide py-4.5 rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,32,50,0.5)]">
                <span className="relative z-10 flex items-center justify-center gap-2 py-1">
                  {mode === "mint" ? "MINT crUSD NOW" : "REDEEM FOR USDT"}
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>

              <div className="mt-5 text-center font-mono text-[10px] text-dim tracking-wide">
                SIMULATED ENVIRONMENT · CONNECT TRONLINK TO EXECUTE ON MAINNET
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
