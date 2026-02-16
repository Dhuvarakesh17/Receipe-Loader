import { FileText, Globe, Star, Clock, Users } from "lucide-react";

const renderStars = (rating) => {
  if (rating === null || rating === undefined || rating === "") return "N/A";
  const value = Math.max(0, Math.min(5, Number(rating)));
  const full = Math.floor(value);
  const half = value - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(full)].map((_, i) => (
        <Star
          key={`full-${i}`}
          size={16}
          className="fill-yellow-400 text-yellow-400"
        />
      ))}
      {half === 1 && (
        <Star size={16} className="fill-yellow-200 text-yellow-400" />
      )}
      {[...Array(empty)].map((_, i) => (
        <Star key={`empty-${i}`} size={16} className="text-gray-300" />
      ))}
    </div>
  );
};

const RecipeTable = ({ recipes, onRowClick }) => (
  <div className="glass-effect rounded-2xl shadow-2xl overflow-hidden animate-scaleIn">
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
            <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <FileText size={18} />
                Recipe Name
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Globe size={18} />
                Cuisine
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Star size={18} />
                Rating
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Clock size={18} />
                Time
              </div>
            </th>
            <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <Users size={18} />
                Serves
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {recipes.map((recipe, idx) => (
            <tr
              key={recipe._id || recipe.id || idx}
              className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 cursor-pointer transition-all duration-200 group"
              onClick={() => onRowClick(recipe)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onRowClick(recipe);
                }
              }}
            >
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <div
                    className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors truncate max-w-xs"
                    title={recipe.title}
                  >
                    {recipe.title || "Untitled Recipe"}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full bg-cyan-100 text-cyan-800">
                  {recipe.cuisine || "N/A"}
                </span>
              </td>
              <td className="px-6 py-4">{renderStars(recipe.rating)}</td>
              <td className="px-6 py-4 text-gray-700 font-medium">
                {recipe.total_time ? (
                  <div className="flex items-center gap-1">
                    <span>{recipe.total_time}</span>
                    <span className="text-xs text-gray-500">min</span>
                  </div>
                ) : (
                  <span className="text-gray-400">N/A</span>
                )}
              </td>
              <td className="px-6 py-4 text-center">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold">
                  {recipe.serves || "?"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default RecipeTable;
