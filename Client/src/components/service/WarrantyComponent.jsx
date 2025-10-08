import React from "react";
import { useTranslation } from "react-i18next";
import ServiceDiscountComponent from "./ServiceDiscountComponent";

const WarrantyComponent = () => {
  const { t, i18n } = useTranslation("service");
  const items = [
    { key: "engine", img: "/Service/ServiceEngine.png" },
    { key: "airConditionCompressor", img: "/Service/ServiceThermal.svg" },
    { key: "steeringWheelTray", img: "/Service/ServiceSteering.png" },
    { key: "gearBox", img: "/Service/ServiceGearbox.svg" },
    { key: "engineRefrigerator", img: "/Service/EngineRefrigirator.svg" },
    { key: "backDifferential", img: "/Service/ServiceBackDifferential.svg" },
    { key: "brakeCase", img: "/Service/ServiceBrakeCase.svg" },
  ];
  return (
    <div className="container flex flex-col gap-11 py-11">
      <h2 className="font-bold text-3xl sm:text-4xl text-primary text-center text-balance">
        {t("warrantyTitle")}
      </h2>
      <div className="text-justify colorized-lists no-tailwind">
        <p> {t("warrantyDescription")}</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-7">
        {items.map(({ key, img }) => (
          <div
            key={key}
            className="flex flex-col justify-start items-center gap-3"
          >
            <div className="p-3 shadow-lg rounded-lg bg-primary/30 h-20 w-20 flex items-center justify-center">
              <img
                src={img}
                alt={t(`warrantyItems.${key}`)}
                className="max-h-14 max-w-14"
              />
            </div>
            <div className="text-center">{t(`warrantyItems.${key}`)}</div>
          </div>
        ))}
      </div>
      <h2 className="font-bold text-3xl sm:text-4xl text-primary text-center text-balance">

        {t("discounts.title")}
      </h2>
      <ServiceDiscountComponent />
    </div>
  );
};

export default WarrantyComponent;
