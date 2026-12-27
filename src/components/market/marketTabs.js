// Reusable TradingView market-overview tab groups.
// Only widget-confirmed / widely-embeddable symbols are used.
// Index and commodity context uses CFD / spot symbols, never described as futures.
export const marketTabs = {
  indices: {
    title: "Indices (CFD)",
    symbols: [
      { s: "FOREXCOM:SPXUSD", d: "S&P 500 CFD" },
      { s: "FOREXCOM:NSXUSD", d: "Nasdaq 100 CFD" },
    ],
  },
  forex: {
    title: "Forex",
    symbols: [
      { s: "FX:EURUSD", d: "EUR/USD" },
      { s: "FX:USDJPY", d: "USD/JPY" },
      { s: "FX:GBPUSD", d: "GBP/USD" },
      { s: "FX:AUDUSD", d: "AUD/USD" },
      { s: "FX:USDCAD", d: "USD/CAD" },
    ],
  },
  crypto: {
    title: "Crypto",
    symbols: [
      { s: "BITSTAMP:BTCUSD", d: "BTC/USD" },
      { s: "BITSTAMP:ETHUSD", d: "ETH/USD" },
      { s: "COINBASE:SOLUSD", d: "SOL/USD" },
      { s: "BITSTAMP:XRPUSD", d: "XRP/USD" },
    ],
  },
  stocks: {
    title: "Stocks",
    symbols: [
      { s: "NASDAQ:AAPL", d: "AAPL" },
      { s: "NASDAQ:MSFT", d: "MSFT" },
      { s: "NASDAQ:NVDA", d: "NVDA" },
      { s: "NASDAQ:TSLA", d: "TSLA" },
      { s: "NASDAQ:AMZN", d: "AMZN" },
    ],
  },
  commodities: {
    title: "Commodities (spot)",
    symbols: [
      { s: "OANDA:XAUUSD", d: "Gold (spot)" },
      { s: "OANDA:WTICOUSD", d: "WTI Crude (spot)" },
    ],
  },
};