import { useEffect, useRef } from "react";

/**
 * Base wrapper for official TradingView embeddable widgets.
 * Docs: https://www.tradingview.com/widget-docs/getting-started/
 */
export default function TradingViewWidget({
  scriptSrc,
  config,
  height = 400,
  className = "",
  title = "Market widget",
  showAttribution = true,
}) {
  const containerRef = useRef(null);
  const configKey = JSON.stringify(config);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    host.innerHTML = "";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    widget.style.width = "100%";
    widget.style.height = "100%";
    host.appendChild(widget);

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = configKey;
    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [scriptSrc, configKey]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="tradingview-widget-container w-full overflow-hidden rounded-lg"
        style={{ height }}
        role="region"
        aria-label={title}
      />
      {showAttribution && (
        <div className="tradingview-widget-copyright mt-1.5 text-right">
          <a
            href="https://www.tradingview.com/"
            target="_blank"
            rel="noopener nofollow"
            className="text-[10px] text-muted-foreground hover:text-primary transition-colors"
          >
            Charts &amp; quotes by TradingView
          </a>
        </div>
      )}
    </div>
  );
}