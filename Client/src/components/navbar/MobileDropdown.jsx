"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"

const MobileDropdown = ({ labelKey, itemsKeys = [] }) => {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const hasItems = itemsKeys.length > 0
  const currentLang = i18n.language
  const dir = currentLang === "ar" ? "rtl" : "ltr"

  // Map dropdown keys to their corresponding routes
  const getRouteForKey = (key) => {
    const routeMap = {
      cars: "/cars",
      brands: "/brands",
      offers: "/offers",
      discounts: "/discounts",
      services: "/services",
      blog: "/blog",
      whySaleh: "/why-saleh",
      faqs: "/faqs",
      about: "/about",
      terms: "/terms",
      branches: "/branches",
      joinUs: "/join-us",
    }
    return routeMap[key] || `/${key}`
  }

  const handleItemClick = () => {
    setOpen(false) // Close dropdown when item is clicked
  }

  return (
    <div>
      <button
        onClick={hasItems ? () => setOpen(!open) : undefined}
        className={`w-full flex justify-between items-center text-left py-2 ${dir === "rtl" ? "flex-row-reverse" : ""}`}
      >
        <span className="font-medium">{t(`navbar.${labelKey}`)}</span>
        {hasItems && (
          <ChevronDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} size={16} />
        )}
      </button>
      {hasItems && open && (
        <ul className="mt-2 pl-4 space-y-2">
          {itemsKeys.map((key) => (
            <li key={key}>
              <NavLink
                to={getRouteForKey(key)}
                onClick={handleItemClick}
                className={({ isActive }) => `
                  block text-sm py-1 px-2 rounded transition-colors duration-200
                  ${
                    isActive
                      ? "text-primary bg-primary/10 font-medium"
                      : "text-gray-600 hover:text-primary hover:bg-gray-50"
                  }
                  ${dir === "rtl" ? "text-right" : "text-left"}
                `}
              >
                {t(`navbar.${key}`)}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MobileDropdown
