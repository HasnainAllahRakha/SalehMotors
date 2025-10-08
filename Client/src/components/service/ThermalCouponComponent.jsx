import React from "react";
import { useTranslation } from "react-i18next";

const ThermalCouponComponent = () => {
  const { t } = useTranslation("service");

  return (
    <div className="bg-secondry shadow-lg">
      <div className="container flex flex-col gap-11 py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-11">
          <div className="flex flex-col justify-center gap-3 text-black">
            <div className="text-2xl font-semibold">
              {t("ThermalCoupon.title")}
            </div>
            <div className="text-sm">
              {t("ThermalCoupon.description")}
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-end gap-5 ps-3 border-s-2 border-primary">
            <h2 className="font-bold text-3xl sm:text-4xl text-primary break-words">
              {t("ThermalCoupon.titleRight")}
            </h2>
            <img className="w-36" src="./Service/ServiceThermal.svg" alt="Thermal Insulation" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThermalCouponComponent;
