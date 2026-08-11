import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const galleryPhotos = [
  { src: '/images/gallery/1.jpg', caption: 'Gallery Image 1' },
  { src: '/images/gallery/2.jpg', caption: 'Gallery Image 2' },
  { src: '/images/gallery/3.jpg', caption: 'Gallery Image 3' },
  { src: '/images/gallery/4.jpg', caption: 'Gallery Image 4' },
  { src: '/images/gallery/5.jpg', caption: 'Gallery Image 5' },
  { src: '/images/gallery/6.jpg', caption: 'Gallery Image 6' },
];

export default function Gallery() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <div className="section-padding overflow-hidden" style={{ background: '#1A1A1A' }}>
      <div className="container-center-sm">

        {/* Header — fully centered */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="block text-xs font-bold mb-4 uppercase tracking-[0.3em]"
            style={{ color: '#F7941D', fontFamily: 'var(--font-display)' }}
          >
            Gallery
          </span>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            A Feast for the{' '}
            <span style={{ color: '#F7941D' }}>Eyes</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto text-sm leading-relaxed">
            Our photo gallery. Drop your images into{' '}
            <span className="text-orange-400 font-mono text-xs bg-white/5 px-2 py-0.5 rounded">
              public/images/gallery/
            </span>{' '}
            to fill the carousel.
          </p>
        </motion.div>

        {/* Carousel with custom nav */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Custom Prev/Next buttons */}
          <button
            ref={prevRef}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg"
            style={{ background: '#F7941D', color: 'white' }}
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            ref={nextRef}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-lg"
            style={{ background: '#F7941D', color: 'white' }}
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            slidesPerView={1}
            spaceBetween={24}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onSwiper={(swiper) => {
              // Re-init navigation after mount since refs are set after render
              setTimeout(() => {
                if (swiper.params && swiper.params.navigation) {
                  swiper.params.navigation.prevEl = prevRef.current;
                  swiper.params.navigation.nextEl = nextRef.current;
                  swiper.navigation.destroy();
                  swiper.navigation.init();
                  swiper.navigation.update();
                }
              });
            }}
            breakpoints={{
              640: { slidesPerView: 1.4 },
              900: { slidesPerView: 2 },
            }}
            className="pb-12 px-2"
          >
            {galleryPhotos.map((photo, i) => (
              <SwiperSlide key={i}>
                <div
                  className="relative group overflow-hidden bg-[#242424] aspect-[4/3] flex flex-col items-center justify-center border border-white/5 transition-all duration-300 group-hover:border-orange-500/30"
                >
                  {/* Actual image */}
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-10"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />

                  {/* Placeholder when no image */}
                  <div className="hidden absolute inset-0 flex-col items-center justify-center gap-3 z-0">
                    <ImageIcon size={28} className="opacity-20 text-gray-400" />
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-600">
                      {photo.caption}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 flex items-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                    style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.85), transparent 60%)' }}
                  >
                    <span className="text-white text-sm font-bold tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>
                      {photo.caption}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </div>
  );
}
