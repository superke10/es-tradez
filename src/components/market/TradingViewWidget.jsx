import { useEffect, useRef, useState } from "react";
import { RotateCw, ExternalLink } from "lucide-react";

/**
 * Base wrapper for official TradingView embeddable widgets.
 * Docs: https://www.tradingview.com/widget-docs/getting-started/
 * Shows an accessible loading / fallback + retry overlay so a blocked
 * third-party iframe never leaves a giant empty box.
 */
export default function TradingViewWidget({
  scriptSrc,
  config,
  height = 400,
  className = "",
  title = "Market widget",
  showAttribution = true,
  fallbackHref = "https://www.tradingview.com/",
  fallbackLabel = "Open on TradingView",
}) {
  const containerRef = useRef(null);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);
  const configKey = JSON.stringify(config);

  useEffect(() => {
    const host = containerRef.current;
    if (!host) return;

    host.innerHTML = "";
    setStatus("loading");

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

    let cancelled = false;
    let ticks = 0;
    const interval = setInterval(() => {
      if (cancelled) return;
      if (host.querySelector("iframe")) {
        setStatus("ready");
        clearInterval(interval);
        return;
      }
      ticks += 1;
      if (ticks >= 30) {
        setStatus("error");
        clearInterval(interval);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearInterval(interval);
      host.innerHTML = "";
    };
  }, [scriptSrc, configKey, reloadKey]);

  return (
    <div className={className}>
      <div className="relative w-full" style={{ height }}>
        <div
          ref={containerRef}
          className="tradingview-widget-container w-full h-full overflow-hidden rounded-lg"
          role="region"
          aria-label={title}
        />
        {status !== "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center rounded-lg border border-border bg-card/85 backdrop-blur-sm p-3">
            {status === "loading" ? (
              <span className="text-xs text-muted-foreground">Loading {title.toLowerCase()}…</span>
            ) : (
              <>
                <p className="text-xs sm:text-sm text-muted-foreground mb-2 max-w-xs">
                  This {title.toLowerCase()} couldn’t load. It may be blocked by your network or an ad-blocker.
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <button
                    type="button"
                    onClick={() => setReloadKey((k) => k + 1)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <RotateCw className="w-3.5 h-3.5" /> Retry
                  </button>
                  <a
                    href={fallbackHref}
                    target="_blank"
                    rel="noopener nofollow"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> {fallbackLabel}
                  </a>
                </div>
              </>
            )}
          </div>
        )}
      </div>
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