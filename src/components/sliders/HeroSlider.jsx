import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { heroSlides } from '../../data/heroSlides';
import Button from '../common/Button';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSlider = () => {
  return (
    <section className="relative h-[600px] lg:h-[800px] w-full overflow-hidden">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        className="h-full w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="relative w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20" />
              
              <div className="w-full px-6 sm:px-12 lg:px-20 h-full flex flex-col justify-center items-center text-center relative z-10 overflow-hidden">
                <div className="max-w-4xl text-white flex flex-col items-center">
                  <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold mb-4 tracking-tight leading-tight break-words px-2">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-lg lg:text-2xl mb-8 opacity-90 max-w-2xl px-4">
                    {slide.description}
                  </p>
                  <Button variant="white" className="mt-2 sm:mt-6 text-sm sm:text-base">
                    {slide.cta}
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Styles for Swiper Pagination */}
      <style>{`
        .swiper-pagination-bullet {
          background: white !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;
