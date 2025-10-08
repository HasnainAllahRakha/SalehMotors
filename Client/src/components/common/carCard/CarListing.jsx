import { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import CarCard from "./CarCard"
import CarCardSkeleton from "./CarCardSkeleton"
import TabNavigation from "./TabNavigation"
import { getCarsData, getTabs } from "./CarsData"

const CarsListing = () => {
  const { t } = useTranslation("carCard")
  const [activeTab, setActiveTab] = useState(t("tab1"))
  const [loading, setLoading] = useState(true)

  const carsData = getCarsData(t)
  const tabs = getTabs(t)

  useEffect(() => {
    // Update active tab when language changes
    setActiveTab(t("tab1"))
  }, [t])

  useEffect(() => {
    // Show loading when tab changes
    setLoading(true)

    // Simulate loading with 3 second delay
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [activeTab])

  const handleTabChange = (newTab) => {
    setActiveTab(newTab)
  }

  const currentCars = carsData[activeTab] || []
  const displayedCars = currentCars.slice(0, 12)

  return (
    <div className="container mx-auto p-6">
      <h1 className="font-bold text-3xl sm:text-4xl text-primary text-center mb-8">{t("title")}</h1>

      {/* Tabs */}
      <div className="mb-8">
        <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {loading
          ? // Show skeleton cards while loading
            Array.from({ length: 12 }).map((_, index) => <CarCardSkeleton key={index} />)
          : displayedCars.map((car) => <CarCard key={car.id} car={car} />)}
      </div>

      {/* Show More Button */}
      <div className="text-center m-4">
        <button className="cursor-pointer rounded-md text-sm font-medium bg-secondry text-white hover:bg-secondry/90 shadow-md h-10 px-4 py-2 transition-colors duration-500">
          {t("showMore")}
        </button>
      </div>
    </div>
  )
}

export default CarsListing
