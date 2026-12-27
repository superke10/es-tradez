import TradingViewWidget from "./TradingViewWidget";

// Confirmed-working symbols only. Index/commodity context uses CFD/spot,
// never labelled as futures or indices.
const symbols = [
  { proName: "FX:EURUSD", title: "EUR/USD" },
  { proName: "FX:USDJPY", title: "USD/JPY" },
  { proName: "BITSTAMP:BTCUSD", title: "BTC/USD" },
  { proName: "BITSTAMP:ETHUSD", title: "ETH/USD" },
  { proName: "NASDAQ:AAPL", title: "AAPL" },
  { proName: "NASDAQ:MSFT", title: "MSFT" },
  { proName: "NASDAQ:NVDA", title: "NVDA" },
  { proName: "FOREXCOM:SPXUSD", title: "S&P 500 (CFD)" },
  { proName: "FOREXCOM:NSXUSD", title: "Nasdaq 100 (CFD)" },
  { proName: "OANDA:XAUUSD", title: "Gold (spot)" },
  { proName: "OANDA:WTICOUSD", title: "WTI Crude (spot)" },
];

export default function TickerTape() {
  return (
    <div className="border-b border-border bg-card/40">
      <TradingViewWidget
        scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js"
        height={56}
        showAttribution={false}
        title="Live market ticker"
        fallbackHref="https://www.tradingview.com/markets/"
        fallbackLabel="Open markets on TradingView"
        config={{
          symbols,
          showSymbolLogo: true,
          isTransparent: true,
          displayMode: "adaptive",
          colorTheme: "dark",
          locale: "en",
        }}
      />
    </div>
  );
}