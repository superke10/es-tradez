import { useState } from "react";
import TradingViewWidget from "./TradingViewWidget";

const INTERVALS = [
  { label: "1m", value: "1" },
  { label: "5m", value: "5" },
  { label: "15m", value: "15" },
  { label: "1H", value: "60" },
  { label: "4H", value: "240" },
  { label: "1D", value: "D" },
  { label: "1W", value: "W" },
];

export default function AdvancedChart({
  instruments = [],
  defaultSymbol,
  defaultInterval = "D",
  height = 480,
}) {
  const [symbol, setSymbol] = useState(defaultSymbol || instruments[0]?.symbol);
  const [interval, setIntervalValue] = useState(defaultInterval);

  return (
    <div>
      {instruments.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2.5" role="group" aria-label="Select instrument">
          {instruments.map((i) => {
            const label = i.label || i.name || i.symbol;
            const active = i.symbol === symbol;
            return (
              <button
                key={i.symbol}
                type="button"
                onClick={() => setSymbol(i.symbol)}
                aria-pressed={active}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
                }`}
              >
                {label}
                {i.kind && <span className="ml-1.5 text-[10px] font-normal opacity-60">{i.kind}</span>}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap gap-1 mb-2.5" role="group" aria-label="Select timeframe">
        {INTERVALS.map((iv) => {
          const active = iv.value === interval;
          return (
            <button
              key={iv.value}
              type="button"
              onClick={() => setIntervalValue(iv.value)}
              aria-pressed={active}
              className={`px-2 py-1 rounded text-[11px] font-semibold border transition-colors ${
                active
                  ? "bg-primary/15 text-primary border-primary/40"
                  : "bg-background text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {iv.label}
            </button>
          );
        })}
      </div>

      <TradingViewWidget
        key={`${symbol}-${interval}`}
        scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"
        height={height}
        title="Interactive price chart"
        config={{
          width: "100%",
          height,
          symbol,
          interval,
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          allow_symbol_change: true,
          hide_side_toolbar: false,
          withdateranges: true,
          details: false,
          support_host: "https://www.tradingview.com",
        }}
      />
    </div>
  );
}