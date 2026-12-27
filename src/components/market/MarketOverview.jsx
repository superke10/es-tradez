import TradingViewWidget from "./TradingViewWidget";

/**
 * Legacy Market Overview embed (documented, reliably mounts an iframe).
 * https://www.tradingview.com/widget-docs/widgets/watchlists/legacy-market-overview/
 */
export default function MarketOverview({ tabs = [], height = 460, showAttribution = true }) {
  const widgetTabs = tabs.map((t) => ({
    title: t.title,
    originalTitle: t.title,
    symbols: t.symbols,
  }));

  return (
    <TradingViewWidget
      scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js"
      height={height}
      showAttribution={showAttribution}
      title="Market overview"
      fallbackHref="https://www.tradingview.com/markets/"
      fallbackLabel="Open markets on TradingView"
      config={{
        colorTheme: "dark",
        dateRange: "12M",
        showChart: true,
        locale: "en",
        width: "100%",
        height: "100%",
        largeChartUrl: "",
        isTransparent: true,
        showSymbolLogo: true,
        showFloatingTooltip: true,
        tabs: widgetTabs,
      }}
    />
  );
}