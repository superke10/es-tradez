import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import MarketOverview from "@/components/market/MarketOverview";
import DataDisclosure from "@/components/market/DataDisclosure";
import { marketTabs } from "@/components/market/marketTabs";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden surface-gradient">
      <div className="absolute inset-0 grid-bg opacity-[0.12] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left: value proposition */}
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-[11px] font-semibold uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            Market Intelligence
          </span>

          <h1 className="font-grotesk text-4xl md:text-6xl font-bold leading-[1.08] tracking-tight mb-6">
            Markets in focus.<br />
            <span className="text-primary">Decisions with context.</span>
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-9 leading-relaxed">
            Chart-driven market intelligence across forex, crypto, equities and futures — with clear context for every
            move, not hype.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link
              to="/markets/stocks"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all text-sm"
            >
              Explore Markets <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/company/signals"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-border text-foreground font-semibold rounded-lg hover:border-primary/50 hover:text-primary transition-all text-sm"
            >
              View Signals
            </Link>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Forex", "Crypto", "Stocks", "Futures"].map((tag) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full bg-card border border-border text-muted-foreground">
                {tag}
              </span>
            ))}
            <span className="text-xs px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
              TradingView-powered charts
            </span>
          </div>
        </div>

        {/* Right: live market overview */}
        <div className="w-full">
          <div className="bg-card/60 border border-border rounded-2xl p-3 shadow-2xl">
            <div className="flex items-center justify-between px-2 pt-1 pb-2">
              <span className="text-xs font-semibold text-foreground uppercase tracking-widest">Market Overview</span>
              <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" /> May be delayed
              </span>
            </div>
            <MarketOverview
              tabs={[marketTabs.indices, marketTabs.forex, marketTabs.crypto]}
              height={380}
              showAttribution={false}
            />
          </div>
          <DataDisclosure className="mt-3 px-1" />
        </div>
      </div>
    </section>
  );
}