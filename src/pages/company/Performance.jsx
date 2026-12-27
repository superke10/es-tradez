import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import usePageTitle from "@/hooks/usePageTitle";

export default function Performance() {
  usePageTitle(
    "Performance — es-tradez",
    "es-tradez publishes only verified, approved trading results. Verified performance history is not yet available."
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-14 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
            <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">Company</span>
            <h1 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Performance</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-sm leading-relaxed">
              We only display results that are logged and explicitly approved for public sharing. No backtests, no demo
              wins, no cherry-picked trades.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-10 text-center"
          >
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="font-grotesk text-xl font-bold text-foreground mb-2">
              Verified performance history is not yet available
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
              Approved, audited results will be published here once available. Until then, we won't show figures we can't
              verify.
            </p>
            <Link
              to="/company/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:bg-primary/90 transition-all"
            >
              Talk to Our Team
            </Link>
          </motion.div>

          <p className="text-xs text-muted-foreground mt-8 max-w-xl mx-auto text-center">
            Past performance is not indicative of future results. Trading involves significant risk of loss. Nothing on
            this page is investment advice.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}