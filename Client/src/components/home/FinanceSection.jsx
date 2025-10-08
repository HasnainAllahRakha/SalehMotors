import { useTranslation } from "react-i18next";
const FinancingSection = () => {
  const { t } = useTranslation("financeSection");
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 w-full bg-white">
        {/* Left Content */}
        <div className="flex flex-col gap-7 h-full justify-center items-end px-5 md:ps-16 py-11">
          <h2 className="font-bold text-3xl sm:text-4xl text-primary">
            {t("title")}
          </h2>

          <p className="text-base font-normal text-justify">{t("paragraph")}</p>

          <div className="flex gap-3 w-full">
            <button className="font-medium transition-all duration-500 bg-primary hover:bg-primary/90 shadow-md h-11 rounded-md px-5 text-md text-white">
              {t("individuals")}
            </button>
            <button className="font-medium transition-all duration-500 bg-secondry hover:bg-secondry/90 shadow-md h-11 rounded-md px-5 text-md text-white">
              {t("corporate")}
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="h-full">
          <img
            src="./Home/FinanceSection.webp"
            alt="Hands holding tablet showing car listing website"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FinancingSection;
