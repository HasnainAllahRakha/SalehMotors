import { useState } from "react";
import { Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const CarCard = ({ car }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const { t, i18n } = useTranslation("carCard");
  const isRTL = i18n.dir() === "rtl";
  const navigate = useNavigate();
  return (
    <div
      className="border border-gray-200 transition-shadow max-w-96 p-3 flex flex-col gap-5 justify-between rounded-md shadow hover:shadow-lg bg-white cusror-pointer
    "
    >
      {/* Name and Heart in same row - Fixed height */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-row gap-1.5 justify-between items-start">
          <div>
            <h3 className="font-bold text-xl text-secondry">{car.name}</h3>
            <span className="font-bold text-sm">{car.year}</span>
          </div>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-2 flex-shrink-0 transition-all duration-500 rounded-full hover:bg-[#f1f5f9]"
          >
            <Heart
              className={`w-6 h-6 ${
                isFavorite ? "fill-red-500 text-red-500" : "text-primary"
              }`}
            />
          </button>
        </div>
      </div>

      <div className="w-24 flex items-start">
        {car.hasDrivingExperience && (
          <img
            src={
              isRTL
                ? "/Card/DrivingExperienceBadgeArabic.svg"
                : "/Card/DrivingExperienceBadge.svg"
            }
            alt="DrivingExperienceBadge"
          />
        )}
      </div>

      <div className="flex flex-col gap-5">
        <div>
          <img
            src={car.image || "/placeholder.svg"}
            alt={car.name}
            className="w-full h-36 object-contain rounded self-center"
          />
          <div className="flex justify-between items-end gap-1">
            {/* Transmission */}
            <div className="relative group flex justify-end items-end gap-1 text-[0.65rem] text-nowrap w-fit select-none font-semibold">
              <img src="/Card/TransmissionIcon.svg" alt="TransmissionIcon" />
              <span className="text-[0.65rem] font-semibold">
                {car.specs.transmission}
              </span>
              <div className="font-normal z-50 absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 bg-white shadow p-1 text-xs rounded">
                {t("transmission")}
              </div>
            </div>

            {/* Engine */}
            <div className="relative group flex justify-end items-end gap-1 text-[0.65rem] text-nowrap w-fit select-none font-semibold">
              <img src="/Card/EngineIcon.svg" alt="EngineIcon" />
              <span className="text-[0.65rem] font-semibold">
                {car.specs.engine}
              </span>
              <div className="font-normal z-50 absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 bg-white shadow p-1 text-xs rounded">
                {t("displacement")}
              </div>
            </div>

            {/* Fuel */}
            <div className="relative group flex justify-end items-end gap-1 text-[0.65rem] text-nowrap w-fit select-none font-semibold">
              <img src="/Card/FuelIcon.svg" alt="Fuel" />
              <span className="text-[0.65rem] font-semibold">
                {car.specs.fuel}
              </span>
              <div className="font-normal z-50 absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 bg-white shadow p-1 text-xs rounded">
                {t("fuelEconomy")}
              </div>
            </div>

            {/* Tyre */}
            <div className="relative group flex justify-end items-end gap-1 text-[0.65rem] text-nowrap w-fit select-none font-semibold">
              <img src="/Card/TyreIcon.svg" alt="Tyre" />
              <span className="text-[0.65rem] font-semibold">
                {car.specs.tyre}
              </span>

              {/* Tooltip with transition */}
              <div className="font-normal z-50 absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 bg-white shadow p-1 text-xs rounded">
                {t("wheels")}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between items-center gap-1">
          <div>
            {car.price === t("request") ? (
              <button className="text-secondry transition-colors rounded-full px-2.5 py-0.5 hover:bg-secondry/10 border-secondry font-semibold text-sm border">
                {t("request")}
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="text-lg text-secondry font-bold">
                  {car.price} {t("price")}
                </span>
                {car.originalPrice && (
                  <span className="text-s font-semibold line-through">
                    {car.originalPrice} {t("price")}
                  </span>
                )}
              </div>
            )}
          </div>
          <button
            onClick={() => navigate("/cardetails")}
            className="cursor-pointer rounded-md text-sm h-10 px-4 py-2 shadow-md bg-primary duration-500 text-white font-medium hover:bg-primary/90 transition-colors"
          >
            {t("browse")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
