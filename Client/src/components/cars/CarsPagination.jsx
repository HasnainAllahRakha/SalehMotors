import { ChevronLeft, ChevronRight } from "lucide-react"

const CarsPagination = () => {
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button className="w-10 h-10 rounded-full bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition-colors">
        1
      </button>

      <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
        2
      </button>

      <span className="px-2 text-gray-500">...</span>

      <button className="w-10 h-10 rounded-full border border-yellow-500 text-yellow-500 flex items-center justify-center hover:bg-yellow-50 transition-colors">
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  )
}

export default CarsPagination
