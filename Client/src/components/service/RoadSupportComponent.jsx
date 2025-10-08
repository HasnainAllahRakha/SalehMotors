import React from "react";
import { useTranslation } from "react-i18next";

const RoadSupportComponent = () => {
  const { t } = useTranslation("service");

  return (
    <div className="bg-white shadow-lg">
      <div className="container flex flex-col gap-11 py-11">
        {/* Title */}
        <h2 className="font-bold text-3xl sm:text-4xl text-primary text-center">
          {t("RoadService.title")}
        </h2>

        {/* Description */}
        <div className="text-justify colorized-lists no-tailwind">
          <p>{t("RoadService.description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-11">
          {/* Left Section */}
          <div className="flex flex-col md:flex-row items-center gap-5">
            <img
              className="w-36"
              src="./Service/ServiceTruck.png"
              alt="Road Support"
            />
            <div className="text-secondry text-lg font-semibold text-justify">
              {t("RoadService.paragraph")}
            </div>
          </div>

          {/* Services List */}
          <ol className="list-decimal list-inside flex flex-col gap-3 ps-3 border-s-2">
            {t("RoadService.service", { returnObjects: true }).map(
              (item, idx) => (
                <li key={idx}>{item}</li>
              )
            )}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RoadSupportComponent;
