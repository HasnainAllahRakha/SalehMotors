"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { NavLink, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

const DropdownMenu = ({ labelKey, itemsKeys = [] }) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const hasItems = itemsKeys.length > 0
  const navigate = useNavigate()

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

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleItemClick = () => {
    setOpen(false) // Close dropdown when item is clicked
  }

  const handleButtonClick = () => {
    if (hasItems) {
      setOpen((prev) => !prev)
    } else {
      const route = getRouteForKey(labelKey)
      navigate(route)
    }
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={handleButtonClick}
        className="flex items-center gap-1 text-black hover:text-primary hover:underline underline-offset-8 transition-colors duration-300 ease-in-out"
      >
        {t(`navbar.${labelKey}`)}
        {hasItems && <ChevronDown size={16} />}
      </button>
      {open && hasItems && (
        <ul className="absolute left-1/2 -translate-x-1/2 bg-white mt-2 shadow rounded-xl p-0.5 z-50 min-w-[150px] text-center font-light shadow-md border border-gray-200">
          {itemsKeys.map((key, idx) => {
            const isFirst = idx === 0
            const isLast = idx === itemsKeys.length - 1
            return (
              <li
                key={key}
                className={`
              px-2 py-1 cursor-pointer text-black
              hover:bg-primary hover:text-white
              ${isFirst ? "hover:rounded-t-lg" : ""}
              ${isLast ? "hover:rounded-b-lg" : ""}
              ${!isFirst && !isLast ? "hover:rounded" : ""}
            `}
              >
                <NavLink to={getRouteForKey(key)} onClick={handleItemClick}>
                  {t(`navbar.${key}`)}
                </NavLink>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default DropdownMenu
