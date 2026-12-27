import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TickerTape from "@/components/market/TickerTape";
import HeroSection from "@/components/home/HeroSection";
import MarketsSection from "@/components/home/MarketsSection";
import MarketInsightsSection from "@/components/home/MarketInsightsSection";
import SignalsSection from "@/components/home/SignalsSection";
import PerformanceSection from "@/components/home/PerformanceSection";
import AboutSection from "@/components/home/AboutSection";
import ContactSection from "@/components/home/ContactSection";
import usePageTitle from "@/hooks/usePageTitle";

export default function Home() {
  usePageTitle(
    "es-tradez — Markets in focus. Decisions with context.",
    "Chart-driven market intelligence across forex, crypto, equities and futures, with TradingView-powered charts and an economic calendar."
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <TickerTape />
      <HeroSection />
      <MarketsSection />
      <MarketInsightsSection />
      <SignalsSection />
      <PerformanceSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}