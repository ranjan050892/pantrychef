import { useState, useEffect } from "react";
import { loadGroceryList, saveGroceryList } from "../utils/storage";
import { trackEvent } from "../utils/analytics";

export function GroceryScreen() {
  const [items, setItems] = useState<string[]>([]);
  const [checked, setChecked] = useState<Set<number>>(new Set());

  useEffect(() => {
    setItems(loadGroceryList());
    trackEvent("page_view", { page: "grocery" });
  }, []);

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const removeChecked = () => {
    const remaining = items.filter((_, idx) => !checked.has(idx));
    setItems(remaining);
    saveGroceryList(remaining);
    setChecked(new Set());
  };

  const clearAll = () => {
    setItems([]);
    saveGroceryList([]);
    setChecked(new Set());
  };

  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-extrabold text-gray-900">
          🛒 Grocery List
        </h1>
        {items.length > 0 && (
          <button
            onClick={clearAll}
            className="text-sm text-gray-400 hover:text-red-400 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">🛍️</p>
          <p className="text-lg font-semibold text-gray-700">List is empty</p>
          <p className="text-sm text-gray-500 mt-2">
            Missing ingredients from recipes will show up here
          </p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl card-shadow overflow-hidden mb-4">
            {items.map((item, idx) => (
              <button
                key={idx}
                onClick={() => toggleItem(idx)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3.5 transition-colors
                  ${idx > 0 ? "border-t border-gray-50" : ""}
                  ${checked.has(idx) ? "bg-gray-50" : ""}`}
              >
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    checked.has(idx)
                      ? "bg-forest-500 border-forest-500"
                      : "border-gray-300"
                  }`}
                >
                  {checked.has(idx) && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
                <span
                  className={`text-sm ${
                    checked.has(idx)
                      ? "text-gray-400 line-through"
                      : "text-gray-700"
                  }`}
                >
                  {item}
                </span>
              </button>
            ))}
          </div>

          {checked.size > 0 && (
            <button
              onClick={removeChecked}
              className="w-full py-3 bg-forest-500 text-white rounded-xl font-semibold 
                         text-sm active:scale-[0.98] transition-transform"
            >
              Remove {checked.size} checked item{checked.size > 1 ? "s" : ""}
            </button>
          )}

          <p className="text-center text-xs text-gray-400 mt-4">
            {items.length} item{items.length !== 1 ? "s" : ""} total
          </p>
        </>
      )}
    </div>
  );
}
