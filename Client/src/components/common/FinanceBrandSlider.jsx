import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";

const carBrands = [
  { label: "Abd Allatief jamel", img: "/FinancingBrands/AbdAllateifJamel.svg" },
  {
    label: "Al Amthal Financing",
    img: "/FinancingBrands/AlamthalFinancing.svg",
  },
  { label: "Al Jabr Financing", img: "/FinancingBrands/AljabrFinancing.svg" },
  { label: "Al Rajhi Bank", img: "/FinancingBrands/AlRajhiBank.svg" },
  { label: "Bank Al bilad", img: "/FinancingBrands/BankAlbilad.svg" },
  { label: "Emirates Nbd", img: "/FinancingBrands/EmiratesNbd.svg" },
  { label: "Ijarah", img: "/FinancingBrands/Ijarah.svg" },
  { label: "Maalem Financing", img: "/FinancingBrands/MaalemFinancing.svg" },
  { label: "Matager Finance", img: "/FinancingBrands/MatagerFinance.svg" },
  { label: "Morabha Finance", img: "/FinancingBrands/MorabhaFinance.svg" },
  { label: "National Commerical Bank", img: "/FinancingBrands/NCB.svg" },
  { label: "Orix", img: "/FinancingBrands/Orix.svg" },
  { label: "Raya Financing", img: "/FinancingBrands/RayaFinancing.svg" },
  { label: "Tager Finance", img: "/FinancingBrands/TagerFinance.svg" },
  { label: "Tamweel Aloula", img: "/FinancingBrands/TamweelAloula.svg" },
  { label: "Tawkelat", img: "/FinancingBrands/Tawkelat.svg" },
  { label: "Tayseer", img: "/FinancingBrands/Tayseer.svg" },
];

const FinancingBrandsSlider = () => {
  const { t, i18n } = useTranslation("financeAgency");
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [key, setKey] = useState(0);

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
  }, [swiperInstance]);

  return (
    <div className="relative container py-10">
      <div className="space-y-7 text-center mb-12">
        <h2 className="font-bold text-3xl sm:text-4xl text-[#BC2025]">
          {t("title")}
        </h2>
        <p className="text-justify lg:text-center">{t("paragraph")}</p>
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
            nextEl: ".custom-brands-button-next",
            prevEl: ".custom-brands-button-prev",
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
          {carBrands.map((brand, index) => (
            <SwiperSlide key={`${key}-${index}`}>
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative group flex justify-center items-center">
                  <img
                    src={brand.img || "/placeholder.svg"}
                    alt={brand.label}
                    className="w-32 h-auto"
                  />
                  {/* Tooltip */}
                  <div className="absolute bg-white top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 text-black shadow-lg px-3 py-1 text-sm rounded whitespace-nowrap z-50 pointer-events-none">
                    {brand.label}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-white"></div>
                  </div>
                </div>
                <div className="mt-4 line-clamp-1 text-center">
                  {brand.label}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button className="custom-brands-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
          <ChevronLeft size={44} strokeWidth={1.1} color="#bc2025" />
        </button>
        <button className="custom-brands-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white/50 hover:bg-white/70 rounded-full flex items-center justify-center hover:shadow-lg transition-all duration-500">
          <ChevronRight size={44} strokeWidth={1.1} color="#bc2025" />
        </button>
      </div>
    </div>
  );
};

export default FinancingBrandsSlider;
