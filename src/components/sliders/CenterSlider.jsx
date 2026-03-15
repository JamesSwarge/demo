import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, EffectCoverflow } from 'swiper/modules';
import { centerSlides } from '../../data/centerSlides';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-coverflow';

const CenterSlider = () => {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 mb-12 text-center">
        <h2 className="text-4xl font-bold">Lorem ipsum dolor</h2>
      </div>

      <div className="relative max-w-6xl mx-auto px-12">
        <Swiper
          modules={[Navigation, EffectCoverflow]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 'auto' }
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          className="w-full py-12"
        >
          {centerSlides.map((slide) => (
            <SwiperSlide key={slide.id} className="sm:w-[500px]">
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl transition-transform duration-500">
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="w-full h-[400px] object-cover"
                />
                <div className="p-6 text-center">
                  <p className="text-gray-500 font-medium">{slide.title}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Arrows */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg text-2xl hover:bg-gray-50 transition-colors">
          <FiChevronLeft />
        </button>
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-lg text-2xl hover:bg-gray-50 transition-colors">
          <FiChevronRight />
        </button>
      </div>

      <style>{`
        .swiper-slide-active div {
          transform: scale(1.1);
          z-index: 20;
        }
      `}</style>
    </section>
  );
};

export default CenterSlider;
