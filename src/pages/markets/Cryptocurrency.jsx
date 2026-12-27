import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import MarketExplorer from "@/components/market/MarketExplorer";
import { marketTabs } from "@/components/market/marketTabs";
import { Zap, TrendingUp, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import usePageTitle from "@/hooks/usePageTitle";

const instruments = [
  { name: "Bitcoin", symbol: "BITSTAMP:BTCUSD", kind: "Crypto", exchange: "Bitstamp · BTC/USD" },
  { name: "Ethereum", symbol: "BITSTAMP:ETHUSD", kind: "Crypto", exchange: "Bitstamp · ETH/USD" },
  { name: "Solana", symbol: "COINBASE:SOLUSD", kind: "Crypto", exchange: "Coinbase · SOL/USD" },
  { name: "XRP", symbol: "BITSTAMP:XRPUSD", kind: "Crypto", exchange: "Bitstamp · XRP/USD" },
  { name: "BNB", symbol: "BINANCE:BNBUSDT", kind: "Crypto", exchange: "Binance · BNB/USDT" },
  { name: "Cardano", symbol: "BINANCE:ADAUSDT", kind: "Crypto", exchange: "Binance · ADA/USDT" },
];

export default function Cryptocurrency() {
  usePageTitle(
    "Cryptocurrency Trading — es-tradez",
    "Follow live crypto charts for Bitcoin, Ethereum, Solana and more with TradingView-powered market data."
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
              Crypto <span className="text-primary">Trading</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-12 text-sm leading-relaxed">
              Volatile, fast-moving, and open 24/7. Explore digital assets with interactive candlestick charts and a live
              market overview.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-14">
            {[
              { icon: Zap, label: "24/7 Markets", desc: "Never closes — always opportunity" },
              { icon: TrendingUp, label: "High Volatility", desc: "Bigger swings, bigger moves" },
              { icon: ShieldCheck, label: "Risk Managed", desc: "Defined stop-loss on every setup" },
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

          <MarketExplorer instruments={instruments} overviewTabs={[marketTabs.crypto]} />
        </div>
      </div>
      <Footer />
    </div>
  );
}