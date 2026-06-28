import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MouseGlow } from './components/MouseGlow';
import { LoadingScreen } from './components/LoadingScreen';
import { FloatingHireMe } from './components/FloatingHireMe';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { AboutMe } from './sections/AboutMe';
import { CoreExpertise } from './sections/CoreExpertise';
import { WorkExperience } from './sections/WorkExperience';
import { FeaturedPortfolio } from './sections/FeaturedPortfolio';
import { ContentProcess } from './sections/ContentProcess';
import { Achievements } from './sections/Achievements';
import { Services } from './sections/Services';
import { WhyWorkWithMe } from './sections/WhyWorkWithMe';
import { Tools } from './sections/Tools';
import { Education } from './sections/Education';
import { BrandCollaborations } from './sections/BrandCollaborations';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen bg-[#0B1120] text-[#F8FAFC]">
          {/* Global Interactive Elements */}
          <MouseGlow />
          <FloatingHireMe />
          <Navbar />

          {/* Page Sections */}
          <main>
            <Hero />
            <AboutMe />
            <CoreExpertise />
            <WorkExperience />
            <FeaturedPortfolio />
            <ContentProcess />
            <Achievements />
            <Services />
            <WhyWorkWithMe />
            <Tools />
            <Education />
            <BrandCollaborations />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
