import CarCard from "../common/carCard/CarCard"
import CarsPagination from "./CarsPagination"
import { ListFilter } from "lucide-react"

const CarsGrid = ({ selectedFilters, onOpenMobileMenu }) => {
  const sampleCars = [
    {
      id: 1,
      name: "MG GT STD",
      year: 2024,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "45 litres", engine: "1.5L", wheels: "16 inches" },
      price: "Available Upon Request",
    },
    {
      id: 2,
      name: "GAC GS3 EMZOOM SPORT PLUS",
      year: 2025,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "18 litres", engine: "2.0L", wheels: "17 inches" },
      price: "71,000",
      originalPrice: "70,500",
    },
    {
      id: 3,
      name: "MG ZS LUX",
      year: 2024,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "45 litres", engine: "1.5L", wheels: "17 inches" },
      price: "52,900",
      originalPrice: "60,000",
    },
    {
      id: 4,
      name: "MG HS COM",
      year: 2024,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "55 litres", engine: "2L", wheels: "18 inches" },
      price: "Available Upon Request",
    },
    {
      id: 5,
      name: "HYUNDAI SONATA GLS Smart",
      year: 2025,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "2.5L", engine: "18 litres", wheels: "15.1 km/l" },
      price: "Available Upon Request",
    },
    {
      id: 6,
      name: "HYUNDAI TUCSON GL - Comfort 2.0L",
      year: 2025,
      image: "/placeholder.svg?height=200&width=300",
      specs: { transmission: "Automatic", fuel: "2L", engine: "18 litres", wheels: "13.5 km/l" },
      price: "Available Upon Request",
    },
  ]

 return (
    <>
      {/* Cars Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-red-600">
          Cars <span className="text-yellow-500">(462)</span>
        </h2>

        {/* Mobile Filter Button in Header */}
        <div className="lg:hidden">
          <button
            onClick={onOpenMobileMenu}
            className="p-2 block md:sr-only border rounded-lg bg-white  border-gray-300 shadow-sm hover:shadow-md transition-shadow"
          >
            <ListFilter className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sampleCars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>

      <CarsPagination />
    </>
  )
}

export default CarsGrid
