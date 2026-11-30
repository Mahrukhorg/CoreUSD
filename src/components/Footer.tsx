import { motion } from "framer-motion";
import { Hexagon, ArrowUpRight, Send, MessageCircle, Copy, Check } from "lucide-react";
import { useState } from "react";

const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="currentColor" strokeWidth={0}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="currentColor" strokeWidth={0}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const CONTRACT = "TLpUWaWRBXAxMQDZVpgKH3dBzDXKLUUCtX";

const cols = [
  { title: "PROTOCOL", links: ["Whitepaper", "Audit Reports", "Reserve Dashboard"] },
  { title: "DEVELOPERS", links: ["Documentation", "GitHub", "TRC-20 Spec", "Status Page"] },
  { title: "ECOSYSTEM", links: ["SunSwap Pool", "JustLend Vault", "Exchange Listings"] },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <footer className="relative bg-abyss border-t border-white/6 overflow-hidden">
      {/* CTA */}
      <div className="relative py-28 sm:py-36 text-center px-5 noise">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[30vw] rounded-full bg-crimson/10 blur-[130px]" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="font-mono text-[11px] tracking-[0.3em] text-crimson mb-6">THE FUTURE IS STABLE</div>
          <h2 className="font-display font-black text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.98] tracking-tight">
            ONE COIN.
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-crimson via-crimson-soft to-gold animate-shimmer">
              ONE DOLLAR.
            </span>
          </h2>
          <p className="mt-8 text-mute max-w-xl mx-auto leading-relaxed">
            Join crUSD holders who trust the hardest peg on the fastest network.
            The gate is open — mint your first crUSD in under a minute.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#app" className="group relative overflow-hidden bg-crimson text-white font-display font-bold text-sm tracking-wide px-9 py-4 rounded-full hover:shadow-[0_0_45px_rgba(255,32,50,0.5)] transition-shadow duration-500">
              <span className="relative z-10">MINT crUSD NOW</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            </a>
            <a href="https://www.dextools.io/app/tron/pair-explorer/0xb8565e09f7b4cf23586df6a83369b1505c7791969f18a57b234cdcc05d0e529a" className="flex items-center gap-2 border border-white/12 hover:border-crimson/50 font-display font-semibold text-sm tracking-wide px-8 py-4 rounded-full transition-colors duration-300">
              VIEW LIVE PEG
              <ArrowUpRight className="w-4 h-4 text-crimson" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* contract bar */}
      <div className="relative border-y border-white/6 bg-void/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[10px] tracking-[0.22em] text-dim">CoreUSD (TRC-20)</div>
          <button onClick={copy} className="group flex items-center gap-3 font-mono text-[11px] text-mute hover:text-ice transition-colors">
            <span className="truncate max-w-[280px] sm:max-w-none">{CONTRACT}</span>
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-crimson" />}
          </button>
          <div className="font-mono text-[10px] tracking-[0.22em] text-dim">Tronlink · 2026</div>
        </div>
      </div>

      {/* link grid */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="relative">
              <Hexagon className="w-8 h-8 text-crimson fill-crimson/10" strokeWidth={1.4} />
              <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-[13px]">C</span>
            </div>
            <div className="leading-none">
              <div className="font-display font-bold text-[15px] tracking-wide">COREUSD</div>
              <div className="font-mono text-[10px] text-crimson tracking-[0.25em] mt-1">crUSD</div>
            </div>
          </div>
          <p className="text-mute text-[13px] leading-relaxed max-w-xs">
            The over-collateralized, yield-bearing stablecoin engineered natively
            for the Tron network. Not a promise — a protocol.
          </p>
          <div className="flex gap-3 mt-6">
            {[XIcon, Send, MessageCircle, GithubIcon].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-mute hover:text-crimson hover:border-crimson/40 hover:shadow-[0_0_18px_rgba(255,32,50,0.25)] transition-all duration-300">
                <Icon className="w-4.5 h-4.5" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <div className="font-mono text-[10px] tracking-[0.25em] text-dim mb-5">{c.title}</div>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[13px] text-mute hover:text-crimson-soft transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* bottom bar */}
      <div className="relative border-t border-white/6">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em] text-dim">
          <div>© 2025 COREUSD · ALL RIGHTS RESERVED</div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
            ALL SYSTEMS OPERATIONAL
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-mute transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-mute transition-colors">TERMS</a>
            <a href="#" className="hover:text-mute transition-colors">RISK DISCLOSURE</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
