import HeroSection from '../components/sections/HeroSection';
import ProblemSolutionSection from '../components/sections/ProblemSolutionSection';
import FeatureHighlightsSection from '../components/sections/FeatureHighlightsSection';
import DemoCategoriesSection from '../components/sections/DemoCategoriesSection';
import PricingSection from '../components/sections/PricingSection';
import Footer from '../components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProblemSolutionSection />
      <FeatureHighlightsSection />
      <DemoCategoriesSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
