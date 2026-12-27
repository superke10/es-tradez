import TradingViewWidget from "./TradingViewWidget";

const symbols = [
  { proName: "FX:EURUSD", title: "EUR/USD" },
  { proName: "FX:USDJPY", title: "USD/JPY" },
  { proName: "BITSTAMP:BTCUSD", title: "BTC/USD" },
  { proName: "BITSTAMP:ETHUSD", title: "ETH/USD" },
  { proName: "NASDAQ:AAPL", title: "AAPL" },
  { proName: "NASDAQ:MSFT", title: "MSFT" },
  { proName: "NASDAQ:NVDA", title: "NVDA" },
  { proName: "SP:SPX", title: "S&P 500" },
  { proName: "NASDAQ:NDX", title: "Nasdaq 100" },
  { proName: "CME_MINI:ES1!", title: "ES Futures" },
  { proName: "COMEX:GC1!", title: "Gold" },
  { proName: "NYMEX:CL1!", title: "Crude Oil" },
];

export default function TickerTape() {
  return (
    <div className="border-b border-border bg-card/40">
      <TradingViewWidget
        scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js"
        height={48}
        showAttribution={false}
        title="Live market ticker"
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