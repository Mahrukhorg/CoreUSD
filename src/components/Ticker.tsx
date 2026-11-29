import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const items = [
  { pair: "crUSD / USDT", value: "1.0002", change: "+0.02%", up: true },
  { pair: "crUSD / USD", value: "1.0001", change: "+0.01%", up: true },
  { pair: "crUSD / TRX", value: "0.00251", change: "0.00%", flat: true },
  { pair: "SUPPLY", value: "712,406,233 crUSD", change: "+1.2M / 24H", up: true },
  { pair: "TVL RESERVE", value: "$842.4M", change: "+4.1%", up: true },
  { pair: "HOLDERS", value: "128,547", change: "+892", up: true },
  { pair: "MINTED TODAY", value: "6,204,100", change: "", up: true },
  { pair: "BURNED TODAY", value: "2,847,600", change: "", down: true },
  { pair: "PEG HEALTH", value: "STRONG", change: "", up: true },
  { pair: "BLOCK HEIGHT", value: "58,204,119", change: "3s blocks", flat: true },
];

function Row() {
  return (
    <div className="flex items-center shrink-0">
      {items.map((it, i) => (
        <div key={i} className="flex items-center gap-3 px-8 shrink-0">
          <span className="font-mono text-[11px] tracking-[0.14em] text-dim">{it.pair}</span>
          <span className="font-mono text-[12px] font-semibold text-ice">{it.value}</span>
          {it.change && (
            <span
              className={`flex items-center gap-1 font-mono text-[10px] ${
                it.flat ? "text-mute" : it.up ? "text-emerald-400" : "text-crimson"
              }`}
            >
              {it.flat ? <Minus className="w-3 h-3" /> : it.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {it.change}
            </span>
          )}
          <span className="ml-5 w-1 h-1 rounded-full bg-crimson/60" />
        </div>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="relative border-y border-white/6 bg-abyss/80 backdrop-blur">
      <div className="flex overflow-hidden mask-fade-x py-3.5">
        <div className="flex animate-marquee">
          <Row />
          <Row />
        </div>
      </div>
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-void to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-void to-transparent z-10 pointer-events-none" />
    </div>
  );
}
