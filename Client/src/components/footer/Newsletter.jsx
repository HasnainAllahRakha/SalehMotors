import { ArrowRight, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "../../i18n";

const Newsletter = () => {
  const { t } = useTranslation();
  const [isRTL, setIsRTL] = useState(i18n.dir() == "rtl");

  useEffect(() => {
    const langDir = i18n.dir(i18n.language);
    document.body.dir = langDir;
    setIsRTL(langDir == "rtl");
  }, [i18n.language]);

  return (
    <div>
      <h3 className="text-base font-bold text-primary mb-2">
        {t("footer.newsletter")}
      </h3>

      <div className="p-6 bg-[#2B2E2F] flex flex-col gap-4 rounded-lg shadow-sm shadow-white/50">
        <p className="text-base font-bold text-primary">{t("footer.subscribeText")}</p>

        <div className="flex rtl:flex-row w-full">
          {/* Input */}
          <input
            type="email"
            placeholder="Enter your Email Address"
            className={`flex-1 bg-white border-0 text-black placeholder:text-gray-600 px-3 py-3 focus:outline-none focus:ring-2 focus:ring-primary text-sm  ${
              isRTL ? "rounded-r-md" : "rounded-l-md"
            }`}
          />

          {/* Button */}
          <button
            className={`bg-primary hover:bg-primary/80 px-5 py-3 transition-colors ${
              isRTL ? "rounded-l-md" : "rounded-r-md"
            }`}
          >
            {isRTL ? (
              <ArrowLeft className="h-5 w-5 text-white" />
            ) : (
              <ArrowRight className="h-5 w-5 text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
