import React from "react";
import { useTranslation } from "react-i18next";

const StudyComponent = () => {
  const { t } = useTranslation("service");

  // Prices in order matching the repairCostEstimates array
  const prices = [40000, 18000, 13000, 9000, 6000, 2000, 3000];

  return (
    <div className="bg-primary shadow-lg text-background">
      <div className="container flex flex-col gap-11 py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-11">
          {/* Left Section */}
          <div className="flex flex-col md:flex-row items-center gap-5">
            <img className="w-36" src="./Service/ServiceCalculator.svg" alt="Calculator" />
            <div className="text-secondry text-lg font-semibold text-justify">
              {t("Study.paragraph")}
            </div>
          </div>

          {/* Right Section */}
          <div className="ps-3 flex flex-col gap-3 border-s-2">
            {t("Study.repairCostEstimates", { returnObjects: true }).map(
              (estimate, idx) => (
                <div
                  key={idx}
                  className="text-white p-1 flex flex-col sm:flex-row justify-between flex-wrap border border-white/10 shadow hover:shadow-white/15 rounded-lg gap-3 transition-all duration-300"
                >
                  <div className="text-justify">{estimate}</div>
                  <div className="font-semibold text-end">
                    <span>{prices[idx].toLocaleString()}</span>
                    <span className="ms-1">{t("Study.pirce")}</span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyComponent;
