import TradingViewWidget from "./TradingViewWidget";

export default function MarketOverview({ tabs, height = 460, showAttribution = true }) {
  return (
    <TradingViewWidget
      scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-watch-list.js"
      height={height}
      showAttribution={showAttribution}
      title="Market overview watchlist"
      config={{
        colorTheme: "dark",
        dateRange: "1D",
        showChart: true,
        locale: "en",
        width: "100%",
        height: "100%",
        isTransparent: true,
        showSymbolLogo: true,
        tabs,
      }}
    />
  );
}