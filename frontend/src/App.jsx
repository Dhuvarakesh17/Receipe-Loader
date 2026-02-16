import { useState, useEffect, useCallback } from "react";
import { AlertTriangle, UtensilsCrossed } from "lucide-react";
import Controls from "./components/Controls";
import Filters from "./components/Filters";
import RecipeTable from "./components/RecipeTable";
import Pagination from "./components/Pagination";
import DetailDrawer from "./components/DetailDrawer";
import "./App.css";

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit, setLimit] = useState(15);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    title: "",
    cuisine: "",
    calories: "",
    total_time: "",
    rating: "",
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  const normalizeFilters = (raw) =>
    Object.fromEntries(
      Object.entries(raw).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ]),
    );

  const hasActiveFilters = (filterObj) =>
    Object.values(filterObj).some((v) => v !== "");

  const fetchRecipes = useCallback(async (p, l, activeFilters) => {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams({ page: p, limit: l });
      const cleanedFilters = normalizeFilters(activeFilters);

      if (hasActiveFilters(cleanedFilters)) {
        Object.entries(cleanedFilters).forEach(([key, value]) => {
          if (value !== "") params.append(key, value);
        });
        const res = await fetch(
          `http://localhost:8000/api/recipes/search?${params}`,
        );
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data = await res.json();
        setRecipes(data.recipes || []);
        setTotalPages(data.total_pages || 1);
        setTotalRecipes(data.total || 0);
      } else {
        const res = await fetch(
          `http://localhost:8000/api/recipes?page=${p}&limit=${l}`,
        );
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data = await res.json();
        setRecipes(data.receipes || []);
        setTotalPages(data.totalPages || 1);
        setTotalRecipes(data.total || (data.receipes || []).length);
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "Failed to fetch recipes. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setSearching(true);
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
      setSearching(false);
    }, 400);

    return () => {
      clearTimeout(timer);
      setSearching(false);
    };
  }, [filters]);

  useEffect(() => {
    fetchRecipes(page, limit, debouncedFilters);
  }, [page, limit, debouncedFilters, fetchRecipes]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      title: "",
      cuisine: "",
      calories: "",
      total_time: "",
      rating: "",
    });
    setPage(1);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Controls
          limit={limit}
          totalRecipes={totalRecipes}
          onLimitChange={(l) => {
            setLimit(l);
            setPage(1);
          }}
        />
        <Filters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClear={handleClearFilters}
          isSearching={searching}
        />
        {error ? (
          <div className="glass-effect rounded-2xl shadow-2xl p-12 text-center animate-scaleIn">
            <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="text-red-600" size={40} />
            </div>
            <div className="text-red-600 text-xl font-semibold mb-2">
              Oops! Something went wrong
            </div>
            <div className="text-gray-600 mb-6">{error}</div>
            <button
              onClick={() => fetchRecipes(page, limit, debouncedFilters)}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl font-semibold shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          <div className="glass-effect rounded-2xl shadow-2xl p-16 text-center animate-scaleIn">
            <div className="inline-block relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 absolute top-0 left-0"></div>
            </div>
            <div className="mt-6 text-gray-700 font-medium text-lg">
              Loading delicious recipes...
            </div>
          </div>
        ) : recipes.length === 0 ? (
          <div className="glass-effect rounded-2xl shadow-2xl p-16 text-center animate-scaleIn">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center">
              <UtensilsCrossed className="text-blue-600" size={48} />
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-3">
              No recipes found
            </div>
            <div className="text-gray-600">
              {hasActiveFilters(debouncedFilters)
                ? "Try adjusting your filters to discover more recipes"
                : "No recipes available at the moment"}
            </div>
          </div>
        ) : (
          <>
            <RecipeTable recipes={recipes} onRowClick={setSelectedRecipe} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPrevious={() => setPage((p) => p - 1)}
              onNext={() => setPage((p) => p + 1)}
            />
          </>
        )}
        <DetailDrawer
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      </div>
    </div>
  );
};

export default App;
