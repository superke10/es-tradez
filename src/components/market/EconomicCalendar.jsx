import TradingViewWidget from "./TradingViewWidget";

export default function EconomicCalendar({ height = 500 }) {
  return (
    <div>
      <TradingViewWidget
        scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-events.js"
        height={height}
        title="Economic calendar"
        fallbackHref="https://www.tradingview.com/economic-calendar/"
        fallbackLabel="Open economic calendar"
        config={{
          colorTheme: "dark",
          isTransparent: true,
          width: "100%",
          height: "100%",
          locale: "en",
          importanceFilter: "-1,0,1",
          countryFilter: "us,eu,gb,jp,ca,au,ch,cn",
        }}
      />
      <p className="text-xs text-muted-foreground mt-2">
        Calendar not loading?{" "}
        <a
          href="https://www.tradingview.com/economic-calendar/"
          target="_blank"
          rel="noopener nofollow"
          className="text-primary hover:underline"
        >
          Open the full economic calendar on TradingView
        </a>
        .
      </p>
    </div>
  );
}