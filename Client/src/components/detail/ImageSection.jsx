"use client"
import { useState, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Thumbs, Pagination } from "swiper/modules"
import { ChevronLeft, ChevronRight } from "lucide-react"

import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/thumbs"
import "swiper/css/pagination"

const ImageSection = ({
  images = [
    "./Detail/CarInside.webp",
    "./Detail/CarInside.webp",
    "./Detail/CarInside.webp",
    "./Detail/CarInside.webp",
    "./Detail/CarInside.webp",
  ],
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  return (
    <>
      {/* Main Swiper */}
      <div className="relative">
        <Swiper
          loop={true}
          spaceBetween={10}
          navigation={{
            nextEl: nextRef.current,
            prevEl: prevRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current
            swiper.params.navigation.nextEl = nextRef.current
          }}
          thumbs={{ swiper: thumbsSwiper }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          modules={[Navigation, Thumbs, Pagination]}
          className="rounded-sm select-none w-full !h-[215px] sm:!h-[300px] md:!h-[225px] lg:!h-[300px] hover:cursor-pointer"
        >
          {images.map((src, idx) => (
            <SwiperSlide
              className="swiper-slide swiper-slide-visible swiper-slide-fully-visible swiper-slide-thumb-active"
              key={idx}
            >
              <img
                src={src || "/placeholder.svg"}
                className="h-full w-auto object-cover sm:object-fill mx-auto rounded-sm"
                alt={`Slide ${idx + 1}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button
          ref={prevRef}
          className="absolute top-1/2 left-2 z-10 -translate-y-1/2 bg-[#F7F7F7] rounded-full p-2 shadow flex items-center justify-center hover:shadow-lg transition-all duration-500 cursor-pointer"
        >
          <ChevronLeft size={30} strokeWidth={1.1} color="#bc2025" />
        </button>
        <button
          ref={nextRef}
          className="absolute top-1/2 right-2 z-10 -translate-y-1/2 bg-[#F7F7F7]  rounded-full p-2 shadow flex items-center justify-center hover:shadow-lg transition-all duration-500 cursor-pointer"
        >
          <ChevronRight size={30} strokeWidth={1.1} color="#bc2025" />
        </button>
      </div>

      {/* Thumbnail Swiper */}
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView="auto"
        watchSlidesProgress={true}
        modules={[Thumbs]}
        className="swiper-thumb w-full h-1/5 mt-3"
      >
        {images.map((src, idx) => (
          <SwiperSlide key={idx} style={{ width: "150px", marginRight: "10px" }}>
            <img
              src={src || "/placeholder.svg"}
              className="h-full max-w-full shadow-sm rounded-sm cursor-pointer"
              alt={`Thumbnail ${idx + 1}`}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  )
}

export default ImageSection
