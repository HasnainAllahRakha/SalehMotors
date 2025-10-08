"use client";

import { useTranslation } from "react-i18next";

const TabNavigation = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation("carCard");

  const tabs = [t("tab1"), t("tab2"), t("tab3"), t("tab4")];

  return (
    <div className="relative">
      {/* Gray border line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-200"></div>

      {/* Scrollable container for mobile */}
      <div className="relative">
        {/* Left scroll indicator */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none md:hidden"></div>

        {/* Right scroll indicator */}
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none md:hidden"></div>

        {/* Tabs container */}
        <div className="flex lg:justify-between overflow-x-auto scrollbar-hide lg:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`relative flex-shrink-0 px-5 md:px-9 py-1.5 whitespace-nowrap text-lg transition-all duration-300 ease-in-out
    ${
      activeTab === tab
        ? "text-primary font-bold"
        : "text-gray-500 hover:text-gray-700"
    }
  `}
            >
              <span className="transition-all duration-300 ease-in-out">
                {tab}
              </span>
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary transition-all duration-300 ease-in-out" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;
