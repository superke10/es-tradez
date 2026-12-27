export default function DataDisclosure({ className = "" }) {
  return (
    <p className={`text-xs text-muted-foreground leading-relaxed ${className}`}>
      Market data and charts are provided by TradingView. Depending on the exchange and market hours,
      quotes may be delayed or show the last close, and not every instrument trades around the clock.
      This information is for reference and education only and is not investment advice.
    </p>
  );
}