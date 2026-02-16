import { useState, useEffect } from "react";
import {
  X,
  Globe,
  Star,
  Clock,
  ChevronDown,
  ChevronRight,
  Users,
  Activity,
} from "lucide-react";

const DetailDrawer = ({ recipe, onClose }) => {
  const [expandTime, setExpandTime] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && recipe) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [recipe, onClose]);

  useEffect(() => {
    if (recipe) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [recipe]);

  if (!recipe) return null;

  const nutrients = recipe.nutrients || {};

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gradient-to-br from-black/60 to-slate-900/40 backdrop-blur-sm z-40 animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 h-full w-full sm:w-[480px] glass-effect shadow-2xl overflow-y-auto z-50 animate-slideIn"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="relative">
          {/* Header with gradient */}
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 shadow-lg z-10">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white hover:bg-white/20 rounded-full transition-all duration-200"
              aria-label="Close details"
            >
              <X size={24} />
            </button>
            <h2
              id="drawer-title"
              className="text-2xl font-bold text-white pr-12 leading-tight"
            >
              {recipe.title}
            </h2>
          </div>

          <div className="p-6">
            <div className="space-y-4 mb-6">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-4 rounded-xl border-2 border-cyan-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Globe size={20} className="text-cyan-600" />
                  <p className="text-sm font-semibold text-cyan-700 uppercase tracking-wide">
                    Cuisine
                  </p>
                </div>
                <p className="font-bold text-xl text-gray-800">
                  {recipe.cuisine || "N/A"}
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl border-2 border-yellow-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Star size={20} className="text-yellow-500" />
                  <p className="text-sm font-semibold text-yellow-700 uppercase tracking-wide">
                    Rating
                  </p>
                </div>
                <p className="font-bold text-xl text-gray-800">
                  {recipe.rating ? `${recipe.rating} / 5.0` : "Not rated"}
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border-2 border-blue-200 shadow-sm">
                <button
                  onClick={() => setExpandTime(!expandTime)}
                  className="flex items-center justify-between w-full text-left group"
                  aria-expanded={expandTime}
                >
                  <div className="flex items-center gap-2">
                    <Clock size={20} className="text-blue-600" />
                    <p className="text-sm font-semibold text-blue-700 uppercase tracking-wide">
                      Time Details
                    </p>
                  </div>
                  {expandTime ? (
                    <ChevronDown
                      size={20}
                      className="text-blue-600 transform transition-transform group-hover:scale-110"
                    />
                  ) : (
                    <ChevronRight
                      size={20}
                      className="text-blue-600 transform transition-transform group-hover:scale-110"
                    />
                  )}
                </button>
                {expandTime && (
                  <div className="mt-4 pt-4 border-t-2 border-blue-200 space-y-3 animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Total Time:
                      </span>
                      <span className="font-bold text-gray-800 bg-white px-3 py-1 rounded-lg">
                        {recipe.total_time ? `${recipe.total_time} min` : "N/A"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Prep Time:
                      </span>
                      <span className="font-bold text-gray-800 bg-white px-3 py-1 rounded-lg">
                        {recipe.prep_time ? `${recipe.prep_time} min` : "N/A"}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={20} className="text-green-600" />
                  <p className="text-sm font-semibold text-green-700 uppercase tracking-wide">
                    Servings
                  </p>
                </div>
                <p className="font-bold text-xl text-gray-800">
                  {recipe.serves || "N/A"} {recipe.serves ? "people" : ""}
                </p>
              </div>
            </div>

            {Object.keys(nutrients).length > 0 && (
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-blue-200 shadow-lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md">
                    <Activity size={24} className="text-white" />
                  </div>
                  <h3 className="font-bold text-xl text-gray-800">
                    Nutrition Facts
                  </h3>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <table className="w-full">
                    <tbody>
                      {nutrients.calories && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Calories
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.calories}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.carbohydrateContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Carbohydrates
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.carbohydrateContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.cholesterolContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Cholesterol
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.cholesterolContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.fiberContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Fiber
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.fiberContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.proteinContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Protein
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.proteinContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.saturatedFatContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Saturated Fat
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.saturatedFatContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.sodiumContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Sodium
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.sodiumContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.sugarContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Sugar
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.sugarContent}
                            </span>
                          </td>
                        </tr>
                      )}
                      {nutrients.fatContent && (
                        <tr className="border-b border-gray-100 last:border-b-0">
                          <td className="text-gray-700 py-3 font-medium">
                            Fat
                          </td>
                          <td className="text-right py-3">
                            <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">
                              {nutrients.fatContent}
                            </span>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailDrawer;
