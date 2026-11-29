import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hexagon, ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { label: "Protocol", href: "#protocol" },
  { label: "Peg", href: "#peg" },
  { label: "Network", href: "#network" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass border-b border-white/5" : "border-b border-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between">
          {/* logo */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative">
              <Hexagon className="w-8 h-8 text-crimson fill-crimson/10 transition-transform duration-500 group-hover:rotate-90" strokeWidth={1.4} />
              <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-[13px] text-ice">C</span>
            </div>
            <div className="leading-none">
              <div className="font-display font-bold text-[15px] tracking-wide">COREUSD</div>
              <div className="font-mono text-[10px] text-crimson tracking-[0.25em] mt-1">crUSD</div>
            </div>
          </a>

          {/* desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-mono text-[11px] tracking-[0.2em] uppercase text-mute hover:text-ice transition-colors duration-300 relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-crimson transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="hidden xl:flex items-center gap-2 font-mono text-[11px] text-mute px-3 py-1.5 rounded-full border border-white/8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
              TRC-20 · LIVE
            </div>
            <a
              href="#app"
              className="group flex items-center gap-2 bg-crimson hover:bg-crimson-soft text-white font-display font-semibold text-[12px] tracking-wide px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,32,50,0.45)]"
            >
              LAUNCH APP
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-ice"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl pt-28 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display text-3xl font-bold py-3 border-b border-white/5 text-ice hover:text-crimson transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="#app"
                onClick={() => setOpen(false)}
                className="mt-6 flex items-center justify-center gap-2 bg-crimson text-white font-display font-semibold px-6 py-4 rounded-full"
              >
                LAUNCH APP <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
