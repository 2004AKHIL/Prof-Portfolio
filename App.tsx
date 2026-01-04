
import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { Certifications } from './components/Certifications';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 space-y-24">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExperienceSection />
      <EducationSection />
      <Certifications />
      <Footer />
    </div>
  );
};

export default App;
