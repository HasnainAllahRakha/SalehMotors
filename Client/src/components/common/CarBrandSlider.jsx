import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getCarBrands } from "../../api/CarBrandApi";
import Loader from "./Loader";

const CarBrandSlider = () => {
  const { t, i18n } = useTranslation("authorizedDistributor");
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [key, setKey] = useState(0);

  // fetch from API
  const {
    data: carBrands,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["carBrands"],
    queryFn: getCarBrands,
  });

  // Force re-render when language changes
  useEffect(() => {
    setKey((prev) => prev + 1);

    const timer = setTimeout(() => {
      if (swiperInstance) {
        swiperInstance.destroy(true, true);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [i18n.language]);

  useEffect(() => {
    if (swiperInstance) {
      setTimeout(() => {
        swiperInstance.update();
        swiperInstance.updateSize();
        swiperInstance.updateSlides();
        swiperInstance.slideTo(0, 0);
      }, 200);
    }
  }, [swiperInstance]);

  return (
    <div className="relative container py-10">
      <h2 className="text-center font-bold text-3xl sm:text-4xl text-primary mb-10">
        {t("title")}
      </h2>

      {/* Loading / Error Messages */}
      {isLoading && (
        <Loader/>
      )}
      {isError && (
        <p className="text-center text-red-500">Error: {error.message}</p>
      )}

      <div className="relative px-12">
        <Swiper
          key={key}
          onSwiper={setSwiperInstance}
          spaceBetween={48}
          loop={true}
          watchOverflow={true}
          watchSlidesProgress={true}
          navigation={{
            nextEl: ".custom-carbrand-button-next",
            prevEl: ".custom-carbrand-button-prev",
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          breakpoints={{
            320: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 32 },
            640: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 40 },
            768: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 48 },
            1024: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: 48 },
            1280: { slidesPerView: 5, slidesPerGroup: 5, spaceBetween: 48 },
          }}
          modules={[Navigation, Pagination]}
          className="!pb-12"
        >
          {/* Render slides only if data is available */}
          {carBrands?.map((brand, index) => (
            <SwiperSlide key={`${key}-${brand.id}-${index}`}>
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative group h-32 flex items-center justify-center">
                  <img
                    src={brand.logoUrl || "/placeholder.svg"}
                    alt={brand.labelEn}
                    className="max-h-full max-w-full object-contain"
                  />
                  {/* Tooltip */}
                  <div className="absolute bg-white top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 text-black shadow-lg px-3 py-1 text-sm rounded whitespace-nowrap z-50 pointer-events-none">
                    {i18n.language === "ar" ? brand.labelAr : brand.labelEn}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-white"></div>
                  </div>
                </div>
                <div className="line-clamp-1 text-center mt-4">
                  {i18n.language === "ar" ? brand.labelAr : brand.labelEn}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button className="custom-carbrand-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
          <ChevronLeft size={44} strokeWidth={1.1} color="#bc2025" />
        </button>
        <button className="custom-carbrand-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
          <ChevronRight size={44} strokeWidth={1.1} color="#bc2025" />
        </button>
      </div>
    </div>
  );
};

export default CarBrandSlider;
