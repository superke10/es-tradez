import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import MarketExplorer from "@/components/market/MarketExplorer";
import { marketTabs } from "@/components/market/marketTabs";
import { Activity, TrendingUp, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "@/hooks/usePageTitle";

const instruments = [
  { name: "E-mini S&P 500 (ES)", symbol: "CME_MINI:ES1!", kind: "Future", exchange: "CME · Continuous" },
  { name: "E-mini Nasdaq 100 (NQ)", symbol: "CME_MINI:NQ1!", kind: "Future", exchange: "CME · Continuous" },
  { name: "Gold (GC)", symbol: "COMEX:GC1!", kind: "Future", exchange: "COMEX · Continuous" },
  { name: "Crude Oil (CL)", symbol: "NYMEX:CL1!", kind: "Future", exchange: "NYMEX · Continuous" },
  { name: "Silver (SI)", symbol: "COMEX:SI1!", kind: "Future", exchange: "COMEX · Continuous" },
  { name: "Natural Gas (NG)", symbol: "NYMEX:NG1!", kind: "Future", exchange: "NYMEX · Continuous" },
];

export default function Futures() {
  usePageTitle(
    "Futures & Options — es-tradez",
    "Follow real index and commodity futures like ES, NQ, GC and CL with TradingView-powered interactive charts."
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
            <p className="text-muted-foreground max-w-2xl mb-12 text-sm leading-relaxed">
              Derivatives markets demand precision. Explore the actual index and commodity futures contracts — ES, NQ, GC, CL
              and more — with interactive charts.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-14">
            {[
              { icon: Activity, label: "Commodities", desc: "Gold, Oil, Silver, Gas futures" },
              { icon: TrendingUp, label: "Index Futures", desc: "ES, NQ and major indices" },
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

          <MarketExplorer instruments={instruments} overviewTabs={[marketTabs.futures, marketTabs.indices]} />
        </div>
      </div>
      <Footer />
    </div>
  );
}