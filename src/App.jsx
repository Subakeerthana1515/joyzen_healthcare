import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from './components/sections/Hero';
import Intro from './components/sections/Intro';
import Features from './components/sections/Features';
import ModernLife from './components/sections/ModernLife';
import CTA from './components/sections/CTA';
import Footer from './components/layout/Footer';

function App() {
  return (
    <>
      <Helmet>
        <title>Integrated Reproductive & Long-Term Healthcare | Joyzen Healthcare</title>
        <meta
          name="description"
          content="Joyzen Healthcare offers integrated reproductive and long-term care connecting hormones, fertility, and wellness. Experience continuous root-cause focused treatment with the same provider throughout your health journey."
        />
        <meta property="og:title" content="Integrated Reproductive & Long-Term Healthcare | Joyzen Healthcare" />
        <meta property="og:description" content="Joyzen Healthcare offers integrated reproductive and long-term care connecting hormones, fertility, and wellness. Experience continuous root-cause focused treatment with the same provider throughout your health journey." />
      </Helmet>

      <main className="w-full bg-[#FAF8F1]">
        <Hero />
        <Intro />
        <Features />
        <ModernLife />
        <CTA />
        <Footer />
      </main>
    </>
  );
}

export default App;