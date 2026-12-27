import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import MarketExplorer from "@/components/market/MarketExplorer";
import { marketTabs } from "@/components/market/marketTabs";
import { BarChart2, TrendingUp, Award } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "@/hooks/usePageTitle";

const instruments = [
  { name: "Apple", symbol: "NASDAQ:AAPL", kind: "Stock", exchange: "NASDAQ · Equity" },
  { name: "Microsoft", symbol: "NASDAQ:MSFT", kind: "Stock", exchange: "NASDAQ · Equity" },
  { name: "NVIDIA", symbol: "NASDAQ:NVDA", kind: "Stock", exchange: "NASDAQ · Equity" },
  { name: "Tesla", symbol: "NASDAQ:TSLA", kind: "Stock", exchange: "NASDAQ · Equity" },
  { name: "Amazon", symbol: "NASDAQ:AMZN", kind: "Stock", exchange: "NASDAQ · Equity" },
  { name: "S&P 500 (CFD)", symbol: "FOREXCOM:SPXUSD", kind: "CFD", exchange: "TradingView CFD · index context" },
  { name: "Nasdaq 100 (CFD)", symbol: "FOREXCOM:NSXUSD", kind: "CFD", exchange: "TradingView CFD · index context" },
];

export default function Stocks() {
  usePageTitle(
    "Stocks & Equities — es-tradez",
    "Track live charts for leading equities like AAPL, MSFT and NVDA, plus major indices, powered by TradingView."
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
              Stocks <span className="text-primary">&amp; Equities</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-12 text-sm leading-relaxed">
              From blue-chip leaders to high-growth tech, explore individual equities and the major indices that frame the
              market with interactive charts.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-14">
            {[
              { icon: BarChart2, label: "NYSE & NASDAQ", desc: "US equities and major indices" },
              { icon: TrendingUp, label: "Swing & Day Trades", desc: "Both timeframes covered" },
              { icon: Award, label: "Index Context", desc: "S&P 500 and Nasdaq 100" },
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

          <MarketExplorer instruments={instruments} overviewTabs={[marketTabs.stocks, marketTabs.indices]} />
        </div>
      </div>
      <Footer />
    </div>
  );
}