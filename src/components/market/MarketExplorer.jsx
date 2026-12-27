import AdvancedChart from "./AdvancedChart";
import MarketOverview from "./MarketOverview";
import DataDisclosure from "./DataDisclosure";

export default function MarketExplorer({ instruments = [], overviewTabs = [], chartHeight = 480 }) {
  return (
    <div className="space-y-8">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-4 sm:p-5">
          <h2 className="font-grotesk font-bold text-foreground text-lg mb-3">Interactive Chart</h2>
          <AdvancedChart
            instruments={instruments}
            defaultSymbol={instruments[0]?.symbol}
            height={chartHeight}
          />
        </div>
        <div className="bg-card border border-border rounded-xl p-4 sm:p-5">
          <h2 className="font-grotesk font-bold text-foreground text-lg mb-3">Market Overview</h2>
          <MarketOverview tabs={overviewTabs} height={chartHeight} />
        </div>
      </div>

      {instruments.length > 0 && (
        <div>
          <h2 className="font-grotesk font-bold text-foreground text-lg mb-3">Covered Instruments</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {instruments.map((r) => (
              <div key={r.symbol} className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-grotesk font-bold text-foreground text-sm">{r.name}</span>
                  <span className="text-[10px] uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded whitespace-nowrap">
                    {r.kind}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-1 font-mono break-all">{r.symbol}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{r.exchange}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <DataDisclosure />
    </div>
  );
}