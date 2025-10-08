import { ChevronDown, Search, CircleUser, AlignLeft, AlignRight } from "lucide-react";
import { Link } from "react-router-dom";
import DropdownMenu from "./DropdownMenu";
import LanguageSelector from "./LanguageSelector";
import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MobileDropdown from "./MobileDropdown";

const Navbar = () => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language;
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getLanguageLabel = () => (currentLang === "ar" ? "🇸🇦" : "🇬🇧");
  const dir = currentLang === "ar" ? "rtl" : "ltr";
  const alignment = dir === "rtl" ? "justify-end" : "justify-start";
  const slideFrom = dir === "rtl" ? "right-0" : "left-0";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".language-selector-wrapper")) {
        setShowLangDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
  }, [mobileMenuOpen]);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-1.5">
          <Link to="/" className="flex items-center gap-1.5">
            <img
              src="/logo.svg"
              alt="Saleh Cars Group Logo"
              className="h-10 w-auto"
            />
            <img
              src="/logotext.svg"
              alt="Saleh Cars Group Text"
              className="h-6 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-6 items-center font-medium">
          <DropdownMenu
            labelKey="cars"
            itemsKeys={["cars", "brands", "offers", "discounts"]}
          />
          <DropdownMenu labelKey="services" />
          <DropdownMenu labelKey="blog" />
          <DropdownMenu
            labelKey="knowUs"
            itemsKeys={["whySaleh", "services", "faqs", "about", "terms"]}
          />
          <DropdownMenu
            labelKey="contactUs"
            itemsKeys={["branches", "joinUs"]}
          />
        </nav>

        {/* Right Section */}
        <div className="flex items-center">
          <div className="relative group">
            <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f1f5f9] cursor-pointer transition-colors">
              <Search className="text-black" />
            </div>

            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded">
              {t("navbar.search") || "Search"}
            </div>
          </div>

          <div className="relative group">
            <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f1f5f9] cursor-pointer transition-colors">
              <CircleUser className="text-black" />
            </div>

            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded">
              {t("navbar.profile") || "Profile"}
            </div>
          </div>

          <div className="relative group language-selector-wrapper">
            <button
              onClick={() => setShowLangDropdown((prev) => !prev)}
              className="w-10 h-10 flex items-center justify-center text-lg rounded-full hover:bg-[#f1f5f9] transition-colors"
            >
              {getLanguageLabel()}
            </button>

            {!showLangDropdown && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded">
                {t("navbar.language") || "Language"}
              </div>
            )}

            {showLangDropdown && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50">
                <LanguageSelector onClose={() => setShowLangDropdown(false)} />
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setMobileMenuOpen(true)} className="md:hidden">
            {dir === "rtl" ? <AlignRight /> : <AlignLeft />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Menu */}
      {/* Mobile Slide-in Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ x: dir === "rtl" ? 300 : -300 }}
              animate={{ x: 0 }}
              exit={{ x: dir === "rtl" ? 300 : -300 }}
              transition={{ type: "tween" }}
              className={`fixed top-0 ${slideFrom} h-full w-[70%] bg-white z-50 p-5 overflow-y-auto`}
              dir={dir}
            >
              {/* Close Button */}
              <div className={`flex ${alignment}`}>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Logo */}
              <div className="flex justify-start my-4">
                <Link to="/" className="flex items-center gap-1.5">
                  <img
                    src="/logo.svg"
                    alt="Saleh Cars Group Logo"
                    className="h-10 w-auto"
                  />
                  <img
                    src="/logotext.svg"
                    alt="Saleh Cars Group Text"
                    className="h-6 w-auto"
                  />
                </Link>
              </div>

              <hr className="border-gray-300 mb-4" />

              {/* Menu Items */}
              <div className="space-y-2">
                <MobileDropdown
                  labelKey="cars"
                  itemsKeys={["cars", "brands", "offers", "discounts"]}
                />
                <MobileDropdown labelKey="services" />
                <MobileDropdown labelKey="blog" />
                <MobileDropdown
                  labelKey="knowUs"
                  itemsKeys={["whySaleh", "services", "faqs", "about", "terms"]}
                />
                <MobileDropdown
                  labelKey="contactUs"
                  itemsKeys={["branches", "joinUs"]}
                />
              </div>

              <hr className="mt-4 border-gray-300" />
            </motion.div>

            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileMenuOpen(false)}
            />
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
