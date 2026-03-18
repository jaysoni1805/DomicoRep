import { useState, useEffect } from 'react';
import ReactLenis from 'lenis/react';

import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device to hide custom cursor
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Custom cursor (hidden on touch devices) */}
      {!isTouchDevice && <CustomCursor />}

      {/* Preloader */}
      <Preloader isLoading={isLoading} />

      {/* Main App */}
      {!isLoading && (
        <ReactLenis root options={{ lerp: 0.09, duration: 1.4 }}>
          <div className="relative min-h-screen flex flex-col items-center w-full bg-[#050505] text-white overflow-x-hidden">
            <div className="w-full flex flex-col relative items-center">
            <Navbar />
            <Hero />
            <About />
            <Services />
            <Portfolio />
            <Process />
            <Testimonials />
            <Contact />
              <Footer />
            </div>
          </div>
        </ReactLenis>
      )}
    </>
  );
}

export default App;
