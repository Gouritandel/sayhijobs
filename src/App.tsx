import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { JobTicker } from '@/components/JobTicker';
import { Leaderboard } from '@/components/Leaderboard';
import { HowItWorks } from '@/components/HowItWorks';
import { AboutFeatures } from '@/components/AboutFeatures';
import { JobsCompanies } from '@/components/JobsCompanies';
import { WhyFaq } from '@/components/WhyFaq';
import { FinalCta } from '@/components/FinalCta';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#f5f3fb] text-slate-700">
      <Navbar />
      <main>
        <Hero />
        <JobTicker />
        <Leaderboard />
        <HowItWorks />
        <AboutFeatures />
        <JobsCompanies />
        <WhyFaq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default App;
