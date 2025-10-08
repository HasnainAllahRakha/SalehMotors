import React from "react";
import { useTranslation } from "react-i18next";

const EntitiesComponent = () => {
  const { t } = useTranslation("service");

  const img = [
    "./Service/ETVC.svg",
    "./Service/MHR.svg",
    "./Service/MOC.svg",
    "./Service/MOD.svg",
    "./Service/SaudiGroup.svg",
    "./Service/MHR.svg",
  ];

  const labels = t("Entities.entity", { returnObjects: true });

  return (
    <div className="space-y-7 text-center">
      <h2 className="font-bold text-3xl sm:text-4xl text-primary">
        {t("Entities.description")}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-9">
        {img.map((src, index) => (
          <div
            key={index}
            className="flex flex-col justify-end items-center gap-1 group relative"
          >
            <img src={src} alt={labels[index]} className="w-32 h-auto" />

            {/* Tooltip */}
            <div className="absolute bg-white left-1/2 -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 text-black shadow-lg px-3 py-1 text-sm rounded whitespace-nowrap z-50 pointer-events-none">
              {labels[index]}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 border-4 border-transparent border-b-white"></div>
            </div>

            {/* Label under image */}
            <div className="line-clamp-1 text-center">{labels[index]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EntitiesComponent;
