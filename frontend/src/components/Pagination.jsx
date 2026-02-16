import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPrevious, onNext }) => (
  <div className="glass-effect rounded-2xl shadow-2xl p-6 mt-6 animate-scaleIn">
    <div className="flex justify-between items-center">
      <button
        onClick={onPrevious}
        disabled={currentPage === 1}
        className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed rounded-xl font-semibold transition-all duration-200 shadow-lg disabled:shadow-none transform hover:scale-105 disabled:transform-none flex items-center gap-2"
      >
        <ChevronLeft
          size={20}
          className="transform group-hover:-translate-x-1 transition-transform"
        />
        Previous
      </button>
      <div className="text-center">
        <div className="text-sm text-gray-600 font-medium mb-1">Page</div>
        <div className="font-bold text-gray-800">
          <span className="text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            {currentPage}
          </span>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-xl text-gray-600">{totalPages}</span>
        </div>
      </div>
      <button
        onClick={onNext}
        disabled={currentPage === totalPages}
        className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed rounded-xl font-semibold transition-all duration-200 shadow-lg disabled:shadow-none transform hover:scale-105 disabled:transform-none flex items-center gap-2"
      >
        Next
        <ChevronRight
          size={20}
          className="transform group-hover:translate-x-1 transition-transform"
        />
      </button>
    </div>
  </div>
);

export default Pagination;
