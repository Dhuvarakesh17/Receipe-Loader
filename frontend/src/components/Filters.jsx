import {
  Search,
  Target,
  Globe,
  TrendingUp,
  Clock,
  Star,
  X,
} from "lucide-react";

const Filters = ({ filters, onFilterChange, onClear, isSearching }) => {
  const activeFilterCount = Object.values(filters).filter(
    (v) => v !== "",
  ).length;

  return (
    <div className="glass-effect rounded-2xl shadow-2xl p-6 mb-6 animate-scaleIn">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
            <Search className="text-white" size={20} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">
            Search Filters
            {activeFilterCount > 0 && (
              <span className="ml-3 inline-flex items-center justify-center px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full shadow-md">
                {activeFilterCount}
              </span>
            )}
          </h3>
        </div>
        {isSearching && (
          <div className="flex items-center gap-2 text-blue-600 font-medium">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
            <span className="text-sm">Searching...</span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="text-sm font-semibold block mb-2 text-gray-700 flex items-center gap-2">
            <Target size={16} className="text-blue-600" />
            Title
          </label>
          <input
            type="text"
            placeholder="Search by name..."
            value={filters.title || ""}
            onChange={(e) => onFilterChange("title", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm"
          />
        </div>

        <div>
          <label className="text-sm font-semibold block mb-2 text-gray-700 flex items-center gap-2">
            <Globe size={16} className="text-cyan-600" />
            Cuisine
          </label>
          <input
            type="text"
            placeholder="e.g., Italian"
            value={filters.cuisine || ""}
            onChange={(e) => onFilterChange("cuisine", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm"
          />
        </div>

        <div>
          <label className="text-sm font-semibold block mb-2 text-gray-700 flex items-center gap-2">
            <TrendingUp size={16} className="text-orange-600" />
            Calories
          </label>
          <input
            type="text"
            placeholder="e.g., >=500"
            value={filters.calories || ""}
            onChange={(e) => onFilterChange("calories", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm"
          />
        </div>

        <div>
          <label className="text-sm font-semibold block mb-2 text-gray-700 flex items-center gap-2">
            <Clock size={16} className="text-blue-600" />
            Time (min)
          </label>
          <input
            type="text"
            placeholder="e.g., <=30"
            value={filters.total_time || ""}
            onChange={(e) => onFilterChange("total_time", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm"
          />
        </div>

        <div>
          <label className="text-sm font-semibold block mb-2 text-gray-700 flex items-center gap-2">
            <Star size={16} className="text-yellow-500" />
            Rating
          </label>
          <input
            type="text"
            placeholder="e.g., >=4"
            value={filters.rating || ""}
            onChange={(e) => onFilterChange("rating", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white shadow-sm"
          />
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={onClear}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-xl font-semibold transition-all duration-200 shadow-lg transform hover:scale-105 flex items-center gap-2"
        >
          <X size={18} />
          Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );
};

export default Filters;
