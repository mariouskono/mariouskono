import React from 'react';
import Navbar from './components/Layout/Navbar';
import SmoothScroll from './components/Layout/SmoothScroll'; 
import CustomCursor from './components/UI/CustomCursor';

import Hero from './components/Sections/Hero';
import Marquee from './components/UI/Marquee';
import Preloader from './components/UI/Preloader';
import About from './components/Sections/About';
import Experience from './components/Sections/Experience';
import Skills from './components/Sections/Skills';
import Projects from './components/Sections/Projects';
import Certificates from './components/Sections/Certificates';
import ContactFooter from './components/Sections/ContactFooter';

function App() {
  const [isLoading, setIsLoading] = React.useState(true);
  const handlePreloaderComplete = React.useCallback(() => setIsLoading(false), []);

  return (
    <SmoothScroll>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      
      <div className="min-h-screen bg-cream-50 text-slate-900 font-sans selection:bg-offbrand-green selection:text-slate-900 overflow-x-clip relative">
        <CustomCursor />
        <Navbar />
        
        <main>
          <Hero />
          <Marquee text1="ABOUT ME" text2="WHO AM I" className="bg-[#f4efe6] text-slate-900 border-t-4 border-slate-900" />
          <About />
          <Marquee text1="MY JOURNEY" text2="WORK EXPERIENCE" className="bg-[#f97316] text-slate-900 border-t-4 border-slate-900" />
          <Experience />
          <Marquee text1="TECHNICAL SKILLS" text2="MY ARSENAL" className="bg-slate-900 text-[#f4efe6] border-t-4 border-slate-900" />
          <Skills />
          <Marquee text1="SELECTED WORKS" text2="MY PORTFOLIO" className="bg-cream-50 text-slate-900 border-t-4 border-slate-900" />
          <Projects />

          <Certificates />
          <ContactFooter />
        </main>

      </div>
    </SmoothScroll>
  );
}

export default App;