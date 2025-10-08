const CarsTabNavigation = ({ activeTab, onTabChange }) => {
  return (
    <div className="inline-flex h-10 items-center justify-center border-gray-200 border-b-2 mb-7 w-full">
      <button
        onClick={() => onTabChange("brands")}
        className={`px-5 md:px-9 py-1.5 text-xl border-b-2 transition-all duration-50 ${
          activeTab === "brands"
            ? "border-primary text-primary font-bold"
            : "border-transparent text-gray-500 hover:text-gray-700 font-medium"
        }`}
      >
        Brands
      </button>

      <button
        onClick={() => onTabChange("details")}
        className={`px-5 md:px-9 py-1.5 text-xl border-b-2 transition-all duration-50 ${
          activeTab === "details"
            ? "border-primary text-primary font-bold"
            : "border-transparent text-gray-500 hover:text-gray-700 font-medium"
        }`}
      >
        Details
      </button>
    </div>
  );
};

export default CarsTabNavigation;
