// Reusable TradingView watchlist tab groups (exchange-qualified symbols).
export const marketTabs = {
  indices: {
    title: "Indices",
    symbols: [
      { s: "SP:SPX", d: "S&P 500" },
      { s: "NASDAQ:NDX", d: "Nasdaq 100" },
      { s: "TVC:DJI", d: "Dow Jones" },
      { s: "TVC:UKX", d: "FTSE 100" },
      { s: "TVC:NI225", d: "Nikkei 225" },
    ],
  },
  forex: {
    title: "Forex",
    symbols: [
      { s: "FX:EURUSD", d: "EUR/USD" },
      { s: "FX:GBPUSD", d: "GBP/USD" },
      { s: "FX:USDJPY", d: "USD/JPY" },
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
      { s: "BINANCE:ADAUSDT", d: "ADA/USDT" },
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
  futures: {
    title: "Futures",
    symbols: [
      { s: "CME_MINI:ES1!", d: "ES (S&P 500)" },
      { s: "CME_MINI:NQ1!", d: "NQ (Nasdaq)" },
      { s: "COMEX:GC1!", d: "GC (Gold)" },
      { s: "NYMEX:CL1!", d: "CL (Crude Oil)" },
      { s: "COMEX:SI1!", d: "SI (Silver)" },
    ],
  },
};