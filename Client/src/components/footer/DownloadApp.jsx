import { Play, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

const DownloadApp = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-base font-bold text-primary mb-2">
        {t("footer.downloadApp")}
      </h3>

      <div className="flex space-x-2">
        {/* Playstore Button */}
        <div className="relative group">
          <button className="bg-[#2B2E2F] border border-[#E2E8F0] hover:bg-white hover:border-[#E2E8F0] rounded-full p-2 transition-colors">
            <Play className="h-6 w-6 text-[#B6BABD] group-hover:text-black transition-colors" />
          </button>
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded whitespace-nowrap text-black">
            Playstore
          </div>
        </div>

        {/* Apple Button */}
        <div className="relative group">
          <button className="bg-[#2B2E2F] border border-[#E2E8F0] hover:bg-white hover:border-[#E2E8F0] rounded-full p-2 transition-colors">
            <Smartphone className="h-6 w-6 text-[#B6BABD] group-hover:text-black transition-colors" />
          </button>
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-white shadow p-1 text-sm rounded whitespace-nowrap text-black">
            Apple
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadApp;
