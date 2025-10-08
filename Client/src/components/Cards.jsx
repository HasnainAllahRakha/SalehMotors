import { useTranslation } from "react-i18next";
import { Car, Gauge, Circle, Fuel } from "lucide-react";

const VehicleCard = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm mx-auto">
      <div className="p-4 flex justify-between items-start">
        <div>
          <h2 className="text-lg font-bold text-yellow-600 uppercase">{t('vehicle.title')}</h2>
          <p className="text-gray-800 font-semibold">{t('vehicle.model')}</p>
          <p className="text-blue-900 font-bold">{t('vehicle.year')}</p>
        </div>
        <button className="text-red-500">
          ❤️
        </button>
      </div>

      <img
        src="/your-car-image.png" // 🔁 replace with real path
        alt={t('vehicle.title')}
        className="w-full h-auto object-cover"
      />

      <div className="flex justify-around text-sm text-gray-700 py-4">
        <div className="flex flex-col items-center">
          <Car size={20} />
          {t('vehicle.automatic')}
        </div>
        <div className="flex flex-col items-center">
          <Gauge size={20} />
          {t('vehicle.engine')}
        </div>
        <div className="flex flex-col items-center">
          <Circle size={20} />
          {t('vehicle.wheels')}
        </div>
        <div className="flex flex-col items-center">
          <Fuel size={20} />
          {t('vehicle.mileage')}
        </div>
      </div>

      <div className="px-4 pb-4 flex justify-between items-center">
        <div>
          <p className="text-yellow-600 text-lg font-bold">{t('vehicle.newPrice')}</p>
          <p className="line-through text-gray-500 text-sm">{t('vehicle.oldPrice')}</p>
        </div>
        <button className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm">
          {t('vehicle.browse')}
        </button>
      </div>
    </div>
  );
};

export default VehicleCard;
