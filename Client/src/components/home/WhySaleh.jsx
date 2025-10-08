import { useTranslation } from "react-i18next";

const features = [
  { icon: "/dollar.webp", alt: "Dollar Icon", key: "lowestPrice" },
  { icon: "/car.webp", alt: "Car Icon", key: "guarantee" },
  { icon: "/tow.webp", alt: "Tow Truck Icon", key: "onRoad" },
];

export default function WhySaleh() {
  const { t } = useTranslation("whySaleh");

  return (
    <section className="container text-center py-11">
      {/* Title */}
      <h1 className="font-bold text-4xl sm:text-5xl text-primary mb-4">{t("title")}</h1>
      <p className="leading-relaxed mx-auto">
        {t("description")}
      </p>

      {/* Features */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-24 gap-y-16 mt-12">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="p-5 bg-[#E8B92C]/30 rounded-lg shadow mb-4">
              <img
                src={feature.icon}
                alt={feature.alt}
                className="w-9 h-auto"
                style={{ color: "transparent" }}
              />
            </div>
            <h3 className="font-bold text-2xl text-primary  mb-2">
              {t(`features.${feature.key}.title`)}
            </h3>
            <p className="line-clamp-3 text-s text-center mb-4">
              {t(`features.${feature.key}.description`)}
            </p>
            <button className="cursor-pointer shadow-md text-secondry/90 text-sm font-semibold py-2 px-4 rounded-md border-2 border-secondry hover:bg-secondry/10 transition">
              {t(`features.${feature.key}.readMore`)}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
