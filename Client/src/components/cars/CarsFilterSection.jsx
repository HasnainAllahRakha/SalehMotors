import { useState } from "react"
import CarsTabNavigation from "./CarsTabNavigation"
import CarsBrandsFilter from "./CarsBrandsFilter"
import CarsDetailsFilter from "./CarsDetailsFilter"

const CarsFilterSection = ({ selectedFilters, onFilterChange, onCheckboxChange }) => {
  const [activeTab, setActiveTab] = useState("brands")

  return (
    <div className=" overflow-hidden">
      {/* Tab Navigation - contained within filter section */}
      <CarsTabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Filter Content */}

        {activeTab === "brands" ? (
          <CarsBrandsFilter selectedFilters={selectedFilters} onFilterChange={onFilterChange} />
        ) : (
          <CarsDetailsFilter
            selectedFilters={selectedFilters}
            onFilterChange={onFilterChange}
            onCheckboxChange={onCheckboxChange}
          />
        )}
      </div>

  )
}

export default CarsFilterSection
