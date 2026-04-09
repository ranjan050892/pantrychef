import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { matchRecipes } from "../engine/matcher";
import { loadSelectedIngredients } from "../utils/storage";
import { RecipeCard } from "../components/RecipeCard";
import { trackEvent } from "../utils/analytics";
import { RECIPES } from "../data/recipes";
import { MatchResult, Tag } from "../types";

export function SuggestionsScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tagFilter = searchParams.get("tag") as Tag | null;

  useEffect(() => {
    trackEvent("page_view", { page: "suggestions", tagFilter });
  }, [tagFilter]);

  const results: MatchResult[] = useMemo(() => {
    if (tagFilter) {
      const filtered = RECIPES.filter((r) =>
        r.tags.includes(tagFilter)
      ).sort((a, b) => a.timeMinutes - b.timeMinutes);

      return filtered.slice(0, 8).map((recipe) => ({
        recipe,
        matchedCount: 0,
        totalRequired: 0,
        matchPercent: 100,
        missingIngredients: [],
      }));
    }

    const selected = loadSelectedIngredients();
    if (selected.length === 0) return [];
    return matchRecipes(selected, { maxResults: 5 });
  }, [tagFilter]);

  const title = tagFilter
    ? `${tagFilter.replace("-", " ")} recipes`.replace(/\b\w/g, (c) => c.toUpperCase())
    : "Your Matches";

  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      {/* Back + Title */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white card-shadow flex items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1 className="text-xl font-extrabold text-gray-900">{title}</h1>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🤷</p>
          <p className="text-lg font-semibold text-gray-700">No matches found</p>
          <p className="text-sm text-gray-500 mt-2">
            Try selecting more ingredients
          </p>
          <button
            onClick={() => navigate("/cook")}
            className="mt-6 px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold 
                       active:scale-95 transition-transform"
          >
            Select Ingredients
          </button>
        </div>
      ) : (
        <div className="space-y-3 pb-8">
          {!tagFilter && (
            <p className="text-sm text-gray-500 mb-2">
              {results.length} recipe{results.length !== 1 ? "s" : ""} matched, sorted by best fit
            </p>
          )}
          {results.map((result) => (
            <RecipeCard key={result.recipe.id} result={result} />
          ))}
        </div>
      )}
    </div>
  );
}
