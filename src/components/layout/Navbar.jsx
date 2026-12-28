import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import LogoMark from "@/components/brand/LogoMark";

const marketLinks = [
  { label: "Forex", to: "/markets/forex" },
  { label: "Cryptocurrency", to: "/markets/cryptocurrency" },
  { label: "Stocks & Equities", to: "/markets/stocks" },
  { label: "Futures & Options", to: "/markets/futures" },
];

const pageLinks = [
  { label: "Signals", to: "/company/signals" },
  { label: "Performance", to: "/company/performance" },
  { label: "About", to: "/company/about" },
  { label: "Contact", to: "/company/contact" },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="es-tradez home">
      <LogoMark className="w-8 h-8 flex-shrink-0" />
      <div className="flex flex-col leading-none">
        <span className="font-grotesk font-bold text-base tracking-tight">
          <span className="text-foreground">es-</span><span className="text-primary">tradez</span>
        </span>
        <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground font-medium mt-0.5">Trade · Invest · Grow</span>
      </div>
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [marketsOpen, setMarketsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <div
            className="relative"
            onMouseEnter={() => setMarketsOpen(true)}
            onMouseLeave={() => setMarketsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMarketsOpen((v) => !v)}
              aria-expanded={marketsOpen}
              aria-haspopup="true"
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium tracking-wide"
            >
              Markets <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {marketsOpen && (
              <div className="absolute left-0 top-full pt-3">
                <div className="w-56 bg-card border border-border rounded-lg shadow-xl py-2">
                  {marketLinks.map((m) => (
                    <Link
                      key={m.to}
                      to={m.to}
                      onClick={() => setMarketsOpen(false)}
                      className="block px-4 py-2 text-sm text-muted-foreground hover:text-primary hover:bg-background/60 transition-colors"
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {pageLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/company/contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded hover:bg-primary/90 transition-all"
        >
          Get Started
        </Link>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-card border-b border-border px-6 py-4 flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground mt-1 mb-1">Markets</div>
          {marketLinks.map((m) => (
            <Link
              key={m.to}
              to={m.to}
              className="text-sm text-foreground/90 hover:text-primary transition-colors py-1.5 pl-2"
              onClick={() => setMenuOpen(false)}
            >
              {m.label}
            </Link>
          ))}
          <div className="border-t border-border my-2" />
          {pageLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1.5"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/company/contact"
            className="mt-2 inline-flex items-center justify-center px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}