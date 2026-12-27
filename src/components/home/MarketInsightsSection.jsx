import { motion } from "framer-motion";
import EconomicCalendar from "@/components/market/EconomicCalendar";

export default function MarketInsightsSection() {
  return (
    <section id="insights" className="py-20 px-6 bg-card/20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">Market Insights</span>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
            Economic <span className="text-primary">Calendar</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Track the scheduled economic events and data releases that move markets, powered by TradingView.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-2xl p-4 sm:p-6"
        >
          <EconomicCalendar height={520} />
        </motion.div>
      </div>
    </section>
  );
}