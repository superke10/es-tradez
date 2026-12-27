import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import MarketExplorer from "@/components/market/MarketExplorer";
import { marketTabs } from "@/components/market/marketTabs";
import { Activity, TrendingUp, ShieldCheck, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "@/hooks/usePageTitle";

// Contextual spot / CFD instruments that are embeddable in the free widget.
const instruments = [
  { name: "S&P 500", symbol: "FOREXCOM:SPXUSD", kind: "CFD", exchange: "TradingView CFD · index context" },
  { name: "Nasdaq 100", symbol: "FOREXCOM:NSXUSD", kind: "CFD", exchange: "TradingView CFD · index context" },
  { name: "Gold", symbol: "OANDA:XAUUSD", kind: "Spot", exchange: "OANDA · spot metal" },
  { name: "WTI Crude Oil", symbol: "OANDA:WTICOUSD", kind: "Spot", exchange: "OANDA · spot energy" },
];

// Genuine exchange futures: quotes are not available in the free embed, so we
// link straight to their live TradingView charts instead.
const genuineFutures = [
  { name: "E-mini S&P 500", code: "ES1!", exchange: "CME", url: "https://www.tradingview.com/symbols/CME_MINI-ES1!/" },
  { name: "E-mini Nasdaq 100", code: "NQ1!", exchange: "CME", url: "https://www.tradingview.com/symbols/CME_MINI-NQ1!/" },
  { name: "Gold", code: "GC1!", exchange: "COMEX", url: "https://www.tradingview.com/symbols/COMEX-GC1!/" },
  { name: "Crude Oil", code: "CL1!", exchange: "NYMEX", url: "https://www.tradingview.com/symbols/NYMEX-CL1!/" },
  { name: "Silver", code: "SI1!", exchange: "COMEX", url: "https://www.tradingview.com/symbols/COMEX-SI1!/" },
  { name: "Natural Gas", code: "NG1!", exchange: "NYMEX", url: "https://www.tradingview.com/symbols/NYMEX-NG1!/" },
];

export default function Futures() {
  usePageTitle(
    "Futures & Options — es-tradez",
    "Contextual spot and CFD charts for index and commodity markets, with direct links to genuine exchange futures on TradingView."
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <TickerTape />
      <div className="pt-14 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">Markets</span>
            <h1 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
              Futures <span className="text-primary">&amp; Options</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-10 text-sm leading-relaxed">
              Derivatives markets demand precision. Track the index and commodity markets with contextual spot and CFD
              charts, then jump to the genuine exchange contracts on TradingView.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-10">
            {[
              { icon: Activity, label: "Commodities", desc: "Gold and crude oil spot context" },
              { icon: TrendingUp, label: "Index Context", desc: "S&P 500 and Nasdaq 100 CFDs" },
              { icon: ShieldCheck, label: "Macro-Driven", desc: "Context from global catalysts" },
            ].map((f, i) => (
              <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 + 0.2 }}
                className="bg-card border border-border rounded-xl p-5 flex gap-4 items-start">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{f.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mb-6 bg-primary/5 border border-primary/20 rounded-xl p-4 text-sm text-muted-foreground">
            <span className="text-foreground font-semibold">Contextual spot &amp; CFD instruments.</span> These track the
            underlying markets but are not exchange-traded futures contracts. Genuine futures are listed below.
          </div>

          <MarketExplorer instruments={instruments} overviewTabs={[marketTabs.commodities, marketTabs.indices]} />

          {/* Genuine futures with direct links */}
          <div className="mt-14">
            <h2 className="font-grotesk font-bold text-foreground text-lg mb-2">Genuine Futures Contracts</h2>
            <p className="text-sm text-muted-foreground mb-5 max-w-2xl">
              Exchange-licensed futures quotes are not available in the free embed. Open each contract’s live chart
              directly on TradingView to view it independently.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {genuineFutures.map((f) => (
                <a
                  key={f.code}
                  href={f.url}
                  target="_blank"
                  rel="noopener nofollow"
                  className="bg-card border border-border rounded-lg p-4 hover:border-primary/40 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-grotesk font-bold text-foreground text-sm">{f.name}</span>
                    <span className="text-[10px] uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded whitespace-nowrap">
                      Future
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-mono">{f.code}</div>
                  <div className="text-[11px] text-muted-foreground mt-1">{f.exchange}</div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-3">
                    Open chart <ExternalLink className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}