import "./style.scss";

import SolutionSection  from "./components/SolutionSection/SolutionSection";
import BenefitsSection from "./components/BenefitsSection/BenefitsSection";
import HeroSection from "./components/HeroSection/HeroSection";
import ProblemSection from "./components/ProblemSection/ProblemSection";
import FeaturesSection from "./components/FeaturesSection/FeaturesSection";
import InsightSection from "./components/InsightSection/InsightSection";
import FinalSection from "./components/FinalSection/FinalSection";
import PricingSection from "./components/PricingSection/PricingSection";

export default function Landing() {
  return (
    <div className="landing">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <BenefitsSection />
      <InsightSection />
      <FinalSection />
      <PricingSection />
      
    </div>
  );
}