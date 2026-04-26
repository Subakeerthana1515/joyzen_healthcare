import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from './HeroSection';
import IntroSection from './IntroSection';
import FeaturesSection from './FeaturesSection';
import ModernLifeSection from './ModernLifeSection';
import BookCallSection from './BookCallSection';
import FooterSection from './FooterSection';

const Home = () => {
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

      <main className="w-full bg-white">
        <HeroSection />
        <IntroSection />
        <FeaturesSection />
        <ModernLifeSection />
        <BookCallSection />
        <FooterSection />
      </main>
    </>
  );
};

export default Home;