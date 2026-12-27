import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { DollarSign, Bitcoin, BarChart2, TrendingUp, ArrowRight } from "lucide-react";

const markets = [
  {
    icon: DollarSign,
    title: "Forex",
    tag: "Currency Pairs",
    desc: "Major currency pairs traded with precision timing. EUR/USD, GBP/USD, USD/JPY and more.",
    pairs: ["EUR/USD", "GBP/USD", "USD/JPY"],
    to: "/markets/forex",
    color: "text-green",
    bg: "bg-green/10",
    border: "border-green/20",
  },
  {
    icon: Bitcoin,
    title: "Crypto",
    tag: "Digital Assets",
    desc: "Navigate volatile digital markets with context. Bitcoin, Ethereum, and major altcoins.",
    pairs: ["BTC/USD", "ETH/USD", "SOL/USD"],
    to: "/markets/cryptocurrency",
    color: "text-gold",
    bg: "bg-gold/10",
    border: "border-gold/20",
  },
  {
    icon: BarChart2,
    title: "Stocks",
    tag: "Equities & Indices",
    desc: "Blue-chip and growth equities, plus the S&P 500 and Nasdaq 100 for market context.",
    pairs: ["AAPL", "MSFT", "NVDA"],
    to: "/markets/stocks",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
  },
  {
    icon: TrendingUp,
    title: "Futures",
    tag: "Derivatives",
    desc: "The actual index and commodity contracts — ES, NQ, GC and CL — with interactive charts.",
    pairs: ["ES", "NQ", "GC", "CL"],
    to: "/markets/futures",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/20",
  },
];

export default function MarketsSection() {
  return (
    <section id="markets" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">What We Trade</span>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
            Multi-Market <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Four major asset classes, each with its own interactive charts and live market overview.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {markets.map((market, i) => (
            <motion.div
              key={market.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                to={market.to}
                className={`block h-full bg-card border ${market.border} rounded-xl p-6 hover:border-primary/40 hover:-translate-y-0.5 transition-all group`}
              >
                <div className={`w-10 h-10 ${market.bg} rounded-lg flex items-center justify-center mb-5`}>
                  <market.icon className={`w-5 h-5 ${market.color}`} />
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{market.tag}</div>
                <h3 className="font-grotesk text-xl font-bold text-foreground mb-3">{market.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{market.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {market.pairs.map((p) => (
                    <span key={p} className={`text-xs px-2 py-0.5 ${market.bg} ${market.color} rounded font-mono font-medium`}>{p}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  Explore <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}