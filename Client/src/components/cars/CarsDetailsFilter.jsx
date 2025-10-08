import { ListRestart } from "lucide-react";
import React, { useState } from "react";
import RadixSlider from "./RadixSlider";
const CarsDetailsFilter = ({
  selectedFilters,
  onFilterChange,
  onCheckboxChange,
}) => {
  const filterOptions = {
    drivingMode: ["Normal", "Sport", "Sands", "Snow", "Clay"],
    status: ["Available", "Not Available", "Available Upon Request"],
    engineSystem: ["Gasoline", "Diesel", "Hybrid", "Electrical"],
  };
  const [price, setPrice] = useState([35000]);
  const [year, setYear] = useState([2014]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-lg text-primary mb-3">Driving mode</h3>
        <div className="space-y-2">
          {filterOptions.drivingMode.map((mode) => (
            <div key={mode} className="flex items-center gap-3">
              <div
                onClick={() => onFilterChange("drivingMode", mode)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 shadow shadow-secondary
      ${
        selectedFilters.drivingMode.includes(mode)
          ? "bg-primary border-primary"
          : "border-primary"
      }`}
                >
                  {selectedFilters.drivingMode.includes(mode) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              <span className="text-sm font-medium leading-none hover:cursor-pointer">
                {mode}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {["drivingExperience", "taxable", "applyDiscount", "echoPost"].map(
          (option) => (
            <div key={option} className="flex items-center gap-3">
              <div
                onClick={() => onCheckboxChange(option)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 shadow shadow-secondry
      ${
        selectedFilters[option] ? "bg-primary border-primary" : "border-primary"
      }`}
                >
                  {selectedFilters[option] && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              <span className="text-sm font-medium leading-none hover:cursor-pointer capitalize">
                {option.replace(/([A-Z])/g, " $1").trim()}
              </span>
            </div>
          )
        )}
      </div>

      <div>
        <h3 className="font-bold text-lg text-primary mb-3">Status</h3>
        <div className="space-y-2">
          {filterOptions.status.map((status) => (
            <div key={status} className="flex items-center gap-3">
              <div
                onClick={() => onFilterChange("status", status)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 shadow shadow-secondry
      ${
        selectedFilters.status.includes(status)
          ? "bg-primary border-primary"
          : "border-primary"
      }`}
                >
                  {selectedFilters.status.includes(status) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              <span className="text-sm font-medium leading-none hover:cursor-pointer">
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg text-primary mb-3">Engine System</h3>
        <div className="space-y-2">
          {filterOptions.engineSystem.map((engine) => (
            <div key={engine} className="flex items-center gap-3">
              <div
                onClick={() => onFilterChange("engineSystem", engine)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all duration-200 shadow-secondry shadow
      ${
        selectedFilters.engineSystem.includes(engine)
          ? "bg-primary border-primary"
          : "border-primary"
      }`}
                >
                  {selectedFilters.engineSystem.includes(engine) && (
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      viewBox="0 0 24 24"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>

              <span className="text-sm font-medium leading-none hover:cursor-pointer">
                {engine}
              </span>
            </div>
          ))}
        </div>
      </div>

    
           <RadixSlider
        mode="price"
        label="Price"
        unit="SAR"
        min={35000}
        max={100000}
        step={500}
        value={price}
        initial={35000}
        onChange={setPrice}
      />

      {/* Year — auto min/max based on current year */}
      <RadixSlider
        mode="year"
        label="Year"
        value={year}
        onChange={setYear}
        initial={new Date().getFullYear()}  // reset goes to current year (optional)
        yearWindow={25}                     // min = currentYear - 25
      />
      </div>
 
  );
};

export default CarsDetailsFilter;
