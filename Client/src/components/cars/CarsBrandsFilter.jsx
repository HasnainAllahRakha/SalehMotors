"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const CarsBrandsFilter = ({ selectedFilters, onFilterChange }) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const brandData = [
    {
      name: "CHANGAN",
      logo: "/Carbrands/dodge.png",
      models: [
        "CS75 Plus",
        "ALSVIN",
        "Hunter",
        "CS95",
        "CS35 PLUS",
        "UNI-S",
        "UNI-K",
        "UNI-T",
        "UNI-V",
        "EADO PLUS",
      ],
    },
    {
      name: "MG",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HYUNDAI",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "BAIC",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "KIA",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HAVAL",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
       {
      name: "MG",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HYUNDAI",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "BAIC",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "KIA",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HAVAL",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
       {
      name: "MG",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HYUNDAI",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "BAIC",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "KIA",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
    {
      name: "HAVAL",
      logo: "/Carbrands/dodge.png",
      models: [],
    },
  ];

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const dropdownVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="p-2 min-h-[450px]">
      <div className="flex flex-col gap-3">
        {brandData.map((brand, index) => (
          <div
            key={index}
            className=" border-[#E2E8F0] overflow-hidden px-3 border rounded-lg shadow bg-white transition-all duration-300 h-fit mt-2"
          >
            <div
              className="flex flex-1 items-center justify-between text-start font-medium transition-all hover:underline underline-offset-8 text-secondry w-full py-2"
              onClick={() => toggleDropdown(brand.name)}
            >
              <div className="w-full">
                <div className="flex items-center gap-2 w-full justify-between pe-1">
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onFilterChange("brands", brand.name);
                    }}
                    className={`h-4 w-4 rounded-sm border shadow shadow-secondry cursor-pointer flex items-center justify-center transition-all duration-200
    ${
      selectedFilters.brands.includes(brand.name)
        ? "bg-primary border-primary"
        : "border-primary"
    }`}
                  >
                    {selectedFilters.brands.includes(brand.name) && (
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

                  <label className="w-full flex flex-row items-center justify-between text-sm font-medium leading-none hover:cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-black">
                    {brand.name}
                    <img
                      src={brand.logo || "/placeholder.svg"}
                      alt={brand.name}
                      className="w-10"
                    />
                  </label>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-yellow-500" />
            </div>

            <AnimatePresence>
              {openDropdown === brand.name && brand.models.length > 0 && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  className="overflow-hidden"
                >
                  <div className=" pb-4 pt-0 flex flex-col gap-3 items-center  ">
                  <hr className="w-full border-t border-[#E2E8F0]" />
                    {brand.models.map((model, modelIndex) => (
                      <div
                        key={modelIndex}
                        className="flex flex-col gap-3 w-full"
                      >
                        <div className="flex items-center gap-2 w-full justify-between pe-1">
                          <div
                            onClick={() => onFilterChange("models", model)}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <div
                               className={`h-3 w-3 rounded-sm border shadow shadow-secondry cursor-pointer flex items-center justify-center transition-all duration-200
      ${
        selectedFilters.models.includes(model)
          ? "bg-primary border-primary"
          : "border-primary"
      }`}
                            >
                              {selectedFilters.models.includes(model) && (
                                <svg
                                  className="w-2 h-2 text-white"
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
                          <label className="w-full flex flex-row items-center justify-between text-sm font-medium leading-none hover:cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-black">
                            {model}
                          </label>
                        </div>
                        {/* <input
                          type="checkbox"
                          className="w-3 h-3 text-red-600 border-2 border-red-300 rounded focus:ring-red-500"
                          checked={selectedFilters.models.includes(model)}
                          onChange={() => onFilterChange("models", model)}
                        />
                        <span className="text-gray-700 text-sm">{model}</span> */}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarsBrandsFilter;
