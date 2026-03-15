import React from 'react';
import HeroSlider from '../components/sliders/HeroSlider';

const HeroSection = () => {
  return (
    <section className="pt-20"> {/* PT-20 to account for fixed header */}
      <HeroSlider />
    </section>
  );
};

export default HeroSection;
