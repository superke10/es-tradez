import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";

export default function SignalsSection() {
  return (
    <section id="signals" className="py-20 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-xs uppercase tracking-widest text-primary font-semibold mb-3 block">Trading Signals</span>
        <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-foreground mb-4">
          Published <span className="text-primary">Signals</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          We only publish trades that are logged and explicitly approved for public sharing — no demo wins, no cherry-picking.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-card border border-border rounded-2xl p-10"
        >
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-5">
            <Bell className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-grotesk text-xl font-bold text-foreground mb-2">No published signals at this time</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            As soon as a verified signal is published, it will appear here with its full entry, targets, stop-loss and
            outcome.
          </p>
          <Link
            to="/company/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary/30 text-primary text-sm font-semibold rounded-lg hover:bg-primary/10 transition-all"
          >
            Request Signal Access
          </Link>
        </motion.div>

        <p className="text-xs text-muted-foreground mt-8 max-w-xl mx-auto">
          Signals are for educational purposes only and are not financial advice. Trading involves significant risk.
        </p>
      </div>
    </section>
  );
}