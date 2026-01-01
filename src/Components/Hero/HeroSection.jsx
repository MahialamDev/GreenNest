import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import bg1 from "../../assets/bg-1.png";
import bg2 from "../../assets/bg-2.png";
import bg3 from "../../assets/bg-3.png";

const slides = [
  {
    img: bg1,
    title: "Bring Nature Into Your Home",
    subtitle: "Fresh plants, modern lifestyle",
  },
  {
    img: bg2,
    title: "Grow Green, Live Better",
    subtitle: "Sustainable & beautiful plants",
  },
  {
    img: bg3,
    title: "Plants That Inspire Life",
    subtitle: "Nature meets modern design",
  },
];

const HeroSection = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[520px] overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center px-4">
                <motion.div
                  className="max-w-2xl text-center backdrop-blur-md
                  bg-white/10 border border-white/20 rounded-3xl
                  px-8 py-10 shadow-2xl"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                >
                  <motion.h1
                    className="text-4xl md:text-6xl font-extrabold
                    text-white leading-tight drop-shadow-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {slide.title}
                  </motion.h1>

                  <motion.p
                    className="mt-4 text-lg md:text-xl text-gray-200"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {slide.subtitle}
                  </motion.p>

                  <motion.button
                    className="mt-8 px-10 py-3 rounded-full
                    bg-green-600 text-white font-medium
                    shadow-lg shadow-green-500/30
                    hover:bg-green-700 transition"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Explore Collection
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSection;
