
import React from 'react';
import Hero from '../components/Hero';
import WhatWeBuild from '../components/WhatWeBuild';
import Audience from '../components/Audience';
import Capabilities from '../components/Capabilities';
import UseCases from '../components/UseCases';
import Philosophy from '../components/Philosophy';
import Newsletter from '../components/Newsletter';

interface HomePageProps {
  navigateTo: (view: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
  // We pass navigateTo down to Hero for the "Start Building" and "Use Cases" buttons
  return (
    <>
      <Hero navigateTo={navigateTo} />
      <WhatWeBuild />
      <Audience />
      <Capabilities />
      <UseCases />
      <Philosophy />
      <Newsletter />
    </>
  );
};

export default HomePage;
