import React from "react";
import { Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import EntitiesComponent from "./EntitiesComponent";

const PriceComponent = () => {
  const { t } = useTranslation("service");

  // Keys for all the price cards in order
  const priceKeys = ["thermalCoupon", "warranty5000", "warranty8000"];

  return (
    <div className="container flex flex-col gap-11 py-11">
      {/* Title */}
      <div className="font-bold text-3xl sm:text-4xl text-primary text-center">
        {t("Prices.title")}
      </div>

      {/* Note */}
      <div className="colorized-lists no-tailwind text-start">
        <p>{t("Prices.note")}.</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-11">
        {priceKeys.map((key) => (
          <div
            key={key}
            className="rounded-xl shadow-md bg-transparent w-full sm:min-w-96"
          >
            {/* Card Header */}
            <div className="relative p-5 rounded-t-xl shadow-sm text-foreground bg-foreground/20">
              <div className="absolute inset-0 bg-black/60 rounded-t-xl z-0"></div>
              <div className="relative flex flex-col items-center gap-3 z-10">
                <h5 className="font-bold text-xl text-white">
                  {t(`Prices.${key}.title`)}
                </h5>

                {/* Price */}
                <div className="flex items-center gap-2 text-white">
                  <div className="font-bold text-xl">
                    <div className="flex flex-row gap-1.5">
                      <div className="ordinal slashed-zero tabular-nums tracking-wide font-semibold lining-nums">
                        {t(`Prices.${key}.price`)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Button */}
                <a>
                  <button className="text-white cursor-pointer inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-500 bg-primary text-primary-foreground hover:bg-primary/90 shadow-md h-10 px-4 py-2">
                    {t(`Prices.${key}.button`)}
                  </button>
                </a>
              </div>
            </div>

            {/* Description */}
            <div className="p-5 flex flex-col gap-3">
              <div className="flex flex-row gap-1">
                <Check />
                <div>{t(`Prices.${key}.description`)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <EntitiesComponent/>
    </div>
  );
};

export default PriceComponent;
