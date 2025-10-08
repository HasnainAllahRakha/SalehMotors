import { useState } from "react"
import CarsFilterSection from "../components/cars/CarsFilterSection"
import CarsGrid from "../components/cars/CarsGrid"
import MobileFilterMenu from "../components/cars/MobileFilterMenu"
import Banner from "../components/common/Banner"

const CarsPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState({
    brands: [],
    models: [],
    drivingMode: [],
    status: [],
    engineSystem: [],
    drivingExperience: false,
    taxable: false,
    applyDiscount: false,
    echoPost: false,
  })

  const handleFilterChange = (category, value) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter((item) => item !== value)
        : [...prev[category], value],
    }))
  }

  const handleCheckboxChange = (category) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: !prev[category],
    }))
  }

  return (
    <div>
      <Banner/>
    <div className="container flex flex-col gap-11 py-11">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Desktop Filter Section */}
        <div className="p-3 hidden md:flex flex-col gap-3 shadow rounded bg-white/30">
          <CarsFilterSection
            selectedFilters={selectedFilters}
            onFilterChange={handleFilterChange}
            onCheckboxChange={handleCheckboxChange}
          />
        </div>

        {/* Cars Grid Section */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-3 w-full flex flex-col gap-7">
          <CarsGrid selectedFilters={selectedFilters} onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        </div>
      </div>

      {/* Mobile Filter Menu */}
      <MobileFilterMenu
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        selectedFilters={selectedFilters}
        onFilterChange={handleFilterChange}
        onCheckboxChange={handleCheckboxChange}
      />
    </div>
    </div>
  )
}

export default CarsPage
