import { useState, useMemo, useEffect } from "react"
import { useTranslation } from "react-i18next"
import { HomeIcon as House, ChevronRight } from "lucide-react"

const Banner = ({
  breadcrumb = "Cars",
  srcLTR = "/banner4.jpg",
  srcRTL = "/Banner/Cars/ArabicImage.jpg",
  alt = "Banner",
}) => {
  const { i18n } = useTranslation()
  const [imgLoaded, setImgLoaded] = useState(false)

  // Use the current language as dependency instead of just i18n
  const bannerSrc = useMemo(
    () => (i18n.dir() === "rtl" ? srcRTL : srcLTR),
    [i18n.language, srcLTR, srcRTL], // Changed from i18n to i18n.language
  )

  // Reset image loaded state when banner source changes
  useEffect(() => {
    setImgLoaded(false)
  }, [bannerSrc])

  return (
    <div className="relative w-full h-full">
      {/* Skeleton/blur placeholder while the image loads */}
      <div
        className={`absolute inset-0 rounded-b-sm shadow-sm transition-opacity duration-500 ${
          imgLoaded ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <div className="h-full w-full rounded-b-sm animate-pulse bg-gradient-to-br from-gray-300 to-gray-400" />
      </div>

      {/* Main image with blur + fade-in */}
      <img
        key={bannerSrc} // Force re-render when source changes
        src={bannerSrc || "/placeholder.svg"}
        alt={alt}
        onLoad={() => setImgLoaded(true)}
        className={`w-full h-full rounded-b-sm shadow-sm object-cover max-h-[35rem] transition duration-700 ${
          imgLoaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-105"
        }`}
        loading="eager"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="absolute px-4 inset-0 flex flex-col items-center text-center gap-7 text-white justify-center">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 break-words sm:gap-2.5 text-md md:text-xl justify-center">
            <a
              href="/"
              className="py-2.5 px-5 rounded-full hover:shadow hover:shadow-black/25 bg-black/40 hover:bg-black/60 hover:text-secondary transition-all duration-500"
              aria-label="Home"
            >
              <House className="w-6 h-6 md:w-7 md:h-7" />
            </a>
            <li aria-hidden="true">
              <ChevronRight className="w-3 h-3" />
            </li>
            <li className="inline-flex items-center gap-1.5 font-semibold">
              <span className="py-2 px-5 rounded-full shadow shadow-black/25 bg-black/40 tracking-wider text-yellow-500">
                <h1 className="m-0">{breadcrumb}</h1>
              </span>
            </li>
          </ol>
        </nav>
      </div>
    </div>
  )
}

export default Banner
