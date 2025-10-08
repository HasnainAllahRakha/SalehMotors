const CarCardSkeleton = () => {
  return (
    <div className="bg-white rounded-md border border-gray-200 p-3 shadow animate-pulse max-w-96 flex flex-col gap-5 justify-between">
      {/* Name and Heart */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-row gap-1.5 justify-between items-start">
          <div className="space-y-1">
            <div className="h-5 w-36 bg-gray-200 rounded"></div>
            <div className="h-4 w-16 bg-gray-200 rounded"></div>
          </div>
          <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
        </div>
      </div>

      {/* Driving Experience Badge */}
      <div className="w-24 h-6 bg-gray-200 rounded"></div>

      {/* Car Image */}
      <div className="h-36 w-full bg-gray-200 rounded flex-shrink-0"></div>

      {/* Specifications */}
      <div className="flex justify-between items-center gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-4 w-4 bg-gray-200 rounded"></div>
            <div className="h-3 w-10 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>

      {/* Price and Browse Button */}
      <div className="flex justify-between items-center mt-auto">
        <div className="h-5 w-24 bg-gray-200 rounded"></div>
        <div className="h-10 w-20 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default CarCardSkeleton;
