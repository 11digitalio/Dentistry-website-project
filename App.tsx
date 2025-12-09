import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import AudienceSection from './components/AudienceSection';
import HowItWorks from './components/HowItWorks';
import PricingCTA from './components/PricingCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dental-cream font-sans selection:bg-dental-dark selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <AudienceSection />
        <HowItWorks />
        <PricingCTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;