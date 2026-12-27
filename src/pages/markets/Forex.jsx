import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import MarketExplorer from "@/components/market/MarketExplorer";
import { marketTabs } from "@/components/market/marketTabs";
import { Globe, TrendingUp, Clock } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "@/hooks/usePageTitle";

const instruments = [
  { name: "EUR/USD", symbol: "FX:EURUSD", kind: "Forex", exchange: "Spot Forex (FX)" },
  { name: "GBP/USD", symbol: "FX:GBPUSD", kind: "Forex", exchange: "Spot Forex (FX)" },
  { name: "USD/JPY", symbol: "FX:USDJPY", kind: "Forex", exchange: "Spot Forex (FX)" },
  { name: "AUD/USD", symbol: "FX:AUDUSD", kind: "Forex", exchange: "Spot Forex (FX)" },
  { name: "USD/CAD", symbol: "FX:USDCAD", kind: "Forex", exchange: "Spot Forex (FX)" },
  { name: "EUR/GBP", symbol: "FX:EURGBP", kind: "Forex", exchange: "Spot Forex (FX)" },
];

export default function Forex() {
  usePageTitle(
    "Forex Trading — es-tradez",
    "Explore live forex charts for major currency pairs including EUR/USD, GBP/USD and USD/JPY, powered by TradingView."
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
              Forex <span className="text-primary">Trading</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-12 text-sm leading-relaxed">
              The world's largest financial market, trading around the clock through the week. Explore major currency pairs with
              interactive charts and a live market overview.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-14">
            {[
              { icon: Globe, label: "24/5 Market", desc: "Trade across all global sessions" },
              { icon: TrendingUp, label: "High Liquidity", desc: "Tight spreads on major pairs" },
              { icon: Clock, label: "Multi-Timeframe", desc: "Analyze from minutes to weeks" },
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

          <MarketExplorer instruments={instruments} overviewTabs={[marketTabs.forex]} />
        </div>
      </div>
      <Footer />
    </div>
  );
}