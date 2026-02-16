import { UtensilsCrossed } from "lucide-react";

const Controls = ({ limit, totalRecipes, onLimitChange }) => (
  <div className="glass-effect rounded-2xl shadow-2xl p-6 mb-6 animate-scaleIn">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
          <UtensilsCrossed className="text-blue-600" size={40} />
          Recipe Collection
        </h1>
        {totalRecipes > 0 && (
          <p className="text-gray-600 font-medium">
            <span className="text-blue-600 font-bold">{totalRecipes}</span>{" "}
            {totalRecipes === 1 ? "recipe" : "recipes"} ready to explore
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-md border border-blue-100">
        <label htmlFor="limit" className="text-sm font-semibold text-gray-700">
          Show:
        </label>
        <select
          id="limit"
          value={limit}
          onChange={(e) => onLimitChange(parseInt(e.target.value))}
          className="px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white font-semibold text-gray-700 cursor-pointer transition-all"
        >
          <option value={15}>15</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={40}>40</option>
          <option value={50}>50</option>
        </select>
      </div>
    </div>
  </div>
);

export default Controls;
