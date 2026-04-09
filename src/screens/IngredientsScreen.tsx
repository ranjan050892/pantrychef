import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  INGREDIENT_OPTIONS,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from "../data/ingredients";
import {
  saveSelectedIngredients,
  loadSelectedIngredients,
} from "../utils/storage";
import { trackEvent } from "../utils/analytics";

export function IngredientsScreen() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(loadSelectedIngredients())
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    trackEvent("page_view", { page: "ingredients" });
  }, []);

  const toggle = (key: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSearch = () => {
    const keys = Array.from(selected);
    saveSelectedIngredients(keys);
    trackEvent("search", { ingredients: keys, count: keys.length });
    navigate("/suggestions");
  };

  const clearAll = () => setSelected(new Set());

  const filteredOptions = search
    ? INGREDIENT_OPTIONS.filter(
        (ing) =>
          ing.label.toLowerCase().includes(search.toLowerCase()) ||
          ing.key.includes(search.toLowerCase())
      )
    : INGREDIENT_OPTIONS;

  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    items: filteredOptions.filter((ing) => ing.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-extrabold text-gray-900">
          What do you have?
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Tap ingredients you have at home
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search ingredients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-xl px-4 py-3 pl-10 text-sm border border-gray-200 
                     focus:border-brand-400 focus:ring-1 focus:ring-brand-400 outline-none transition"
        />
        <svg
          className="absolute left-3 top-3.5 text-gray-400"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>

      {/* Selected count + clear */}
      {selected.size > 0 && (
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-brand-600">
            {selected.size} selected
          </span>
          <button
            onClick={clearAll}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Ingredient Groups */}
      <div className="space-y-5 pb-28">
        {grouped.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((ing) => {
                const isActive = selected.has(ing.key);
                return (
                  <button
                    key={ing.key}
                    onClick={() => toggle(ing.key)}
                    className={`ingredient-chip ${
                      isActive
                        ? "ingredient-chip-active"
                        : "ingredient-chip-inactive"
                    }`}
                  >
                    <span>{ing.emoji}</span>
                    <span>{ing.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button */}
      {selected.size > 0 && (
        <div className="fixed bottom-20 left-0 right-0 px-4 z-40">
          <div className="max-w-lg mx-auto">
            <button
              onClick={handleSearch}
              className="w-full bg-brand-500 hover:bg-brand-600 text-white rounded-2xl py-4 
                         font-bold text-base card-shadow-lg active:scale-[0.98] transition-all"
            >
              Find Recipes ({selected.size} ingredients) →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
