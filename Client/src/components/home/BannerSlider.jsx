import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "react-i18next";

const banners = [
  "/banner1.jpg",
  "/banner2.jpg",
  "/banner3.jpg",
  "/banner4.jpg",
];

const BannerSlider = () => {
  const { i18n } = useTranslation();
  return (
    <div className="relative">
      <Swiper
        key={i18n.language} // forces re-render when language changes
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000 }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        className="w-full h-auto"
      >
        {banners.map((src, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={src}
              alt={`Banner ${idx + 1}`}
              className="w-full h-auto object-cover"
            />
          </SwiperSlide>
        ))}

        {/* Navigation Buttons */}
        <button className="swiper-button-prev bg-white/50 hover:bg-white/70 rounded-full p-5.5 hover:shadow-xl transition-shadow ease-in-out duration-300"></button>
        <button className="swiper-button-next bg-white/50 hover:bg-white/70 rounded-full p-5.5 hover:shadow-xl transition-shadow ease-in-out duration-300"></button>
      </Swiper>

      {/* Bullet Colors Custom Styling */}
      <style jsx="true">{`
        .swiper-pagination-bullet {
          background: #d1d5db !important; /* default: light gray */
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #bc2025 !important; /* active bullet */
        }
      `}</style>
    </div>
  );
};

export default BannerSlider;
