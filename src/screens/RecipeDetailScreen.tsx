import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRecipeById } from "../engine/matcher";
import { trackEvent } from "../utils/analytics";
import { loadGroceryList, saveGroceryList } from "../utils/storage";
import { loadSelectedIngredients } from "../utils/storage";

export function RecipeDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const recipe = getRecipeById(id || "");
  const [checkedSteps, setCheckedSteps] = useState<Set<number>>(new Set());
  const [groceryAdded, setGroceryAdded] = useState(false);

  useEffect(() => {
    if (recipe) {
      trackEvent("recipe_view", { recipeId: recipe.id, recipeName: recipe.name });
    }
  }, [recipe]);

  if (!recipe) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-6 text-center py-20">
        <p className="text-5xl mb-4">🔍</p>
        <p className="text-lg font-semibold text-gray-700">Recipe not found</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-brand-500 font-semibold"
        >
          Go Home
        </button>
      </div>
    );
  }

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const selectedIngredients = new Set(loadSelectedIngredients());
  const missingItems = recipe.ingredients.filter(
    (ing) => !selectedIngredients.has(ing.key) && !ing.optional
  );

  const addToGrocery = () => {
    const existing = loadGroceryList();
    const newItems = missingItems.map(
      (ing) => `${ing.name} — ${ing.quantity}`
    );
    const merged = Array.from(new Set([...existing, ...newItems]));
    saveGroceryList(merged);
    setGroceryAdded(true);
    trackEvent("add_to_grocery", { recipeId: recipe.id, count: newItems.length });
    setTimeout(() => setGroceryAdded(false), 2000);
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white card-shadow flex items-center justify-center flex-shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-extrabold text-gray-900 truncate">
            {recipe.emoji} {recipe.name}
          </h1>
          {recipe.nameHindi && (
            <p className="text-sm text-gray-400">{recipe.nameHindi}</p>
          )}
        </div>
      </div>

      {/* Meta bar */}
      <div className="flex items-center gap-4 mb-6 text-sm">
        <div className="flex items-center gap-1.5 bg-white rounded-xl px-3 py-2 card-shadow">
          <span>⏱️</span>
          <span className="font-semibold text-gray-700">{recipe.timeMinutes} min</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white rounded-xl px-3 py-2 card-shadow">
          <span>🍽️</span>
          <span className="font-semibold text-gray-700">{recipe.servings} servings</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white rounded-xl px-3 py-2 card-shadow">
          <span>{recipe.difficulty === "easy" ? "🟢" : "🟡"}</span>
          <span className="font-semibold text-gray-700">{recipe.difficulty}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {recipe.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-50 text-brand-600"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Ingredients */}
      <div className="bg-white rounded-2xl p-4 card-shadow mb-5">
        <h2 className="font-bold text-base text-gray-900 mb-3">
          🧾 Ingredients
        </h2>
        <ul className="space-y-2">
          {recipe.ingredients.map((ing, idx) => {
            const have = selectedIngredients.has(ing.key);
            return (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className={`mt-0.5 ${have ? "text-forest-500" : "text-gray-300"}`}>
                  {have ? "✓" : "○"}
                </span>
                <span className={have ? "text-gray-700" : "text-gray-500"}>
                  <span className="font-medium">{ing.name}</span>
                  <span className="text-gray-400"> — {ing.quantity}</span>
                  {ing.optional && (
                    <span className="text-xs text-gray-300 ml-1">(optional)</span>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Missing Ingredients + Grocery */}
      {missingItems.length > 0 && (
        <div className="bg-red-50 rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-sm text-red-600">
              🛒 Missing {missingItems.length} ingredient{missingItems.length > 1 ? "s" : ""}
            </h3>
            <button
              onClick={addToGrocery}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
                groceryAdded
                  ? "bg-forest-500 text-white"
                  : "bg-white text-red-500 active:scale-95"
              }`}
            >
              {groceryAdded ? "✓ Added!" : "Add to Grocery"}
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {missingItems.map((ing) => (
              <span
                key={ing.key}
                className="text-xs px-2 py-0.5 rounded-full bg-white text-red-500"
              >
                {ing.name.split("(")[0].trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Steps */}
      <div className="bg-white rounded-2xl p-4 card-shadow">
        <h2 className="font-bold text-base text-gray-900 mb-3">
          👨‍🍳 Steps
        </h2>
        <ol className="space-y-4">
          {recipe.steps.map((step, idx) => (
            <li key={idx}>
              <button
                onClick={() => toggleStep(idx)}
                className="flex items-start gap-3 text-left w-full"
              >
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    checkedSteps.has(idx)
                      ? "bg-forest-500 text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {checkedSteps.has(idx) ? "✓" : idx + 1}
                </span>
                <span
                  className={`text-sm leading-relaxed pt-0.5 transition-colors ${
                    checkedSteps.has(idx) ? "text-gray-400 line-through" : "text-gray-700"
                  }`}
                >
                  {step}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
