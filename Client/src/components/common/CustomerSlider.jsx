import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "react-i18next";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const FinanceAgencySlider = () => {
  const { t, i18n } = useTranslation("customer");
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [key, setKey] = useState(0);
  const comments = t("comments", { returnObjects: true });

  // Force complete re-render when language changes
  useEffect(() => {
    setKey((prev) => prev + 1);

    // Small delay to ensure DOM is updated
    const timer = setTimeout(() => {
      if (swiperInstance) {
        swiperInstance.destroy(true, true);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [i18n.language]);

  // Additional effect to handle swiper updates
  useEffect(() => {
    if (swiperInstance) {
      setTimeout(() => {
        swiperInstance.update();
        swiperInstance.updateSize();
        swiperInstance.updateSlides();
        swiperInstance.slideTo(0, 0);
      }, 200);
    }
  }, [comments, swiperInstance]);

  return (
    <div className="relative container py-10">
      <div className="space-y-7 text-center">
        <div className="space-y-7 text-center mb-12">
          <h2 className="font-bold text-3xl sm:text-4xl text-primary">
            {t("title")}
          </h2>
          <p className="text-justify lg:text-center mx-auto">
            {t("paragraph")}
          </p>
        </div>

        <div className="relative px-12">
          <Swiper
            key={key} // Force complete re-render on language change
            onSwiper={setSwiperInstance}
            spaceBetween={48}
            loop={true}
            watchOverflow={true}
            watchSlidesProgress={true}
            navigation={{
              nextEl: ".custom-swiper-button-next",
              prevEl: ".custom-swiper-button-prev",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                slidesPerGroup: 1,
                spaceBetween: 32,
              },
              640: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: 40,
              },
              768: {
                slidesPerView: 3,
                slidesPerGroup: 3,
                spaceBetween: 48,
              },
              1024: {
                slidesPerView: 4,
                slidesPerGroup: 4,
                spaceBetween: 48,
              },
              1280: {
                slidesPerView: 5,
                slidesPerGroup: 5,
                spaceBetween: 48,
              },
            }}
            modules={[Navigation, Pagination]}
            className="!pb-12"
          >
            {comments.map((customer, index) => (
              <SwiperSlide key={`${key}-${index}`}>
                <div className="relative bg-white shadow-lg rounded-xl p-4 mt-10 flex flex-col items-center text-center h-60 border border-primary bg-gradient-to-b from-white via-gray-100 to-gray-200">
                  <div className="absolute -top-10 flex justify-center w-full">
                    <span className="relative flex shrink-0 overflow-hidden w-20 h-20 border-4 border-white rounded-full shadow-md">
                      <span className="flex h-full w-full items-center justify-center rounded-full bg-gray-200 text-gray-500">
                        <Quote />
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-3 mt-12 flex-grow">
                    <div className="flex flex-col items-center justify-center gap-1">
                      <h5 className="font-bold text-xl text-primary">
                        {customer.name}
                      </h5>
                      <p className="text-gray-700 text-sm leading-relaxed h-16 overflow-hidden mt-1">
                        {customer.comment}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="custom-swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
            <ChevronLeft size={44} strokeWidth={1.1} color="#bc2025" />
          </button>
          <button className="custom-swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
            <ChevronRight size={44} strokeWidth={1.1} color="#bc2025" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FinanceAgencySlider;
