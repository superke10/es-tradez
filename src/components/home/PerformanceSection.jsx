import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

export default function PerformanceSection() {
  return (
    <section id="performance" className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">Track Record</span>
        <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
          Verified <span className="text-primary">Performance</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          We show only results that are logged and approved for public display — never fabricated or backtested numbers.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-card border border-border rounded-2xl p-10"
        >
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <BarChart3 className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-grotesk text-xl font-bold text-foreground mb-2">Verified performance history is not yet available</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            Approved, audited results will be published here once available. Until then, we won't show figures we can't
            verify.
          </p>
          <Link
            to="/company/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary/30 text-primary text-sm font-semibold rounded-lg hover:bg-primary/10 transition-all"
          >
            Talk to Our Team
          </Link>
        </motion.div>

        <p className="text-xs text-muted-foreground mt-8 max-w-xl mx-auto">
          Past performance is not indicative of future results. Trading involves significant risk of loss.
        </p>
      </div>
    </section>
  );
}