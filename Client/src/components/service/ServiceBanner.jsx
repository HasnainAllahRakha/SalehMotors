import { useState, useMemo, useEffect } from "react"
import { useTranslation } from "react-i18next"

const ServiceBanner = () => {
  const { t, i18n } = useTranslation("service")
  const [bannerLoaded, setBannerLoaded] = useState(false)
  const [backgroundLoaded, setBackgroundLoaded] = useState(false)

  const bannerSrc = useMemo(
    () => (i18n.dir(i18n.language) === "rtl" ? "./Service/BannerInAr.svg" : "./Service/BannerInEng.svg"),
    [i18n.language],
  )

  // Reset banner loaded state when language changes
  useEffect(() => {
    setBannerLoaded(false)
  }, [i18n.language])

  const handleBannerLoad = () => {
    setBannerLoaded(true)
  }

  const handleBackgroundLoad = () => {
    setBackgroundLoaded(true)
  }

  return (
    <div className="relative w-full bg-gradient-to-r from-[#121212] to-[#0D0D0D]">
      <div className="absolute px-7 w-full h-full flex flex-col justify-center gap-1 md:gap-2 lg:gap-4 items-center text-center bg-black/45">
        <div className="text-4xl font-bold text-secondry">{t("bannerTitle")}</div>
        <div className="flex flex-col gap-1.5 text-justify">
          <div className="flex flex-row items-end justify-center flex-wrap gap-3">
            <div>
              <img
                key={bannerSrc}
                src={bannerSrc || "/placeholder.svg"}
                alt="Banner"
                onLoad={handleBannerLoad}
                className="w-[22rem]"
                loading="eager"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row flex-wrap gap-7">
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-500 bg-secondry text-white hover:bg-secondry/90 shadow-md h-10 py-2 px-9 cursor-pointer">
            {t("buyService")}
          </button>
        </div>
      </div>

      <div className="h-[250px]">
        <img
          src="./Service/ServiceBg.png"
          alt="Service Background"
          onLoad={handleBackgroundLoad}
          className={`w-full h-full shadow object-cover transition duration-700 ${
            backgroundLoaded ? "opacity-100 blur-0" : "opacity-0 blur-md scale-105"
          }`}
          loading="eager"
        />
      </div>
    </div>
  )
}

export default ServiceBanner
