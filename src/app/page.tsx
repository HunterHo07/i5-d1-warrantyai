import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/features/HeroSection';
import FeaturesSection from '@/components/features/FeaturesSection';
import DemoSection from '@/components/features/DemoSection';
import MatrixBackground from '@/components/effects/MatrixBackground';

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground opacity={0.05} speed={0.5} density={0.6} />
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <DemoSection />
      </main>
      <Footer />
    </div>
  );
}
