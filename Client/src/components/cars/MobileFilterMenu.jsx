import { useState,useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useTranslation } from "react-i18next";
import CarsTabNavigation from "./CarsTabNavigation"
import CarsBrandsFilter from "./CarsBrandsFilter"
import CarsDetailsFilter from "./CarsDetailsFilter"
const MobileFilterMenu = ({ mobileMenuOpen, setMobileMenuOpen, selectedFilters, onFilterChange, onCheckboxChange }) => {
  const [activeTab, setActiveTab] = useState("brands")
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language;
   const dir = currentLang === "ar" ? "rtl" : "ltr";
  const alignment = dir === "rtl" ? "justify-end" : "justify-start";
  const slideFrom = dir === "rtl" ? "right-0" : "left-0";

    useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    // Cleanup when component unmounts
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])
  return (
    <>
      {/* Mobile Menu Toggle - Floating Button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
                 initial={{ x: dir === "rtl" ? 300 : -300 }}
              animate={{ x: 0 }}
               exit={{ x: dir === "rtl" ? 300 : -300 }}
              transition={{ type: "tween", duration: 0.3 }}
              className={`fixed inset-y-0 right-0 overflow-auto z-70 gap-4 p-6 shadow-lg
             h-full w-[325px] sm:w-[540px] bg-[#F7F7F7]`}
            >
              {/* Header with Close Button */}
              <div className="flex justify-end">
                
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-sm opacity-70 transition-opacity"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tab Navigation */}
             
                <CarsTabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
         

              {/* Filter Content */}
              <div className="">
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

              {/* Apply Filters Button */}
              {/* <div className="sticky bottom-0 border-t border-gray-200 p-4">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary/70 transition-colors"
                >
                  Apply Filters
                </button>
              </div> */}
            </motion.div>

            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-60"
              onClick={() => setMobileMenuOpen(false)}
            />
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default MobileFilterMenu
