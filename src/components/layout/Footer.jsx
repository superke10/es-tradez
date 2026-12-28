import { Link } from "react-router-dom";
import LogoMark from "@/components/brand/LogoMark";

export default function Footer() {
  const markets = [
    { label: "Forex", to: "/markets/forex" },
    { label: "Cryptocurrency", to: "/markets/cryptocurrency" },
    { label: "Stocks & Equities", to: "/markets/stocks" },
    { label: "Futures & Options", to: "/markets/futures" },
  ];

  const company = [
    { label: "About Us", to: "/company/about" },
    { label: "Trading Signals", to: "/company/signals" },
    { label: "Performance", to: "/company/performance" },
    { label: "Contact", to: "/company/contact" },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <LogoMark className="w-9 h-9 flex-shrink-0" />
              <div className="flex flex-col leading-none">
                <span className="font-grotesk font-bold text-base tracking-tight">
                  <span className="text-foreground">es-</span><span className="text-primary">tradez</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground font-medium mt-0.5">Trade · Invest · Grow</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professional trading across Forex, Crypto, Stocks, and Futures — powered by data-driven precision.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-widest">Markets</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {markets.map((m) => (
                <li key={m.label}>
                  <Link to={m.to} className="hover:text-primary transition-colors">{m.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-widest">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {company.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="hover:text-primary transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 es-tradez. All rights reserved.</p>
          <p className="text-center">
            Market data by{" "}
            <a href="https://www.tradingview.com/" target="_blank" rel="noopener nofollow" className="text-primary hover:underline">
              TradingView
            </a>
            . Trading involves significant risk. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
}