import { useNavigate } from "react-router-dom";
import { getTodaySuggestions } from "../engine/matcher";
import { MealCard } from "../components/MealCard";
import { trackEvent } from "../utils/analytics";
import { useEffect } from "react";

export function HomeScreen() {
  const navigate = useNavigate();
  const suggestions = getTodaySuggestions();

  useEffect(() => {
    trackEvent("page_view", { page: "home" });
  }, []);

  const now = new Date().getHours();
  let greeting = "Good Morning";
  if (now >= 12 && now < 17) greeting = "Good Afternoon";
  else if (now >= 17) greeting = "Good Evening";

  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <img src="/pantryChef_logo.png" alt="PantryChef" className="w-12 h-12 rounded-xl" />
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">PantryChef</h1>
          <p className="text-sm text-gray-500">{greeting}! Here's what you can cook today.</p>
        </div>
      </div>

      {/* Quick Action */}
      <button
        onClick={() => navigate("/cook")}
        className="w-full bg-brand-500 text-white rounded-2xl p-4 mb-6 card-shadow-lg 
                   active:scale-[0.98] transition-transform flex items-center justify-between"
      >
        <div>
          <p className="font-bold text-lg">What's in your kitchen?</p>
          <p className="text-sm text-white/80 mt-0.5">
            Select ingredients → get recipes
          </p>
        </div>
        <span className="text-3xl">🥘</span>
      </button>

      {/* Today's Suggestions */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900 mb-3">
          Today's Suggestions
        </h2>
        <div className="space-y-3">
          <MealCard
            recipe={suggestions.breakfast}
            label="Breakfast"
            accent="#E85D04"
          />
          <MealCard
            recipe={suggestions.lunch}
            label="Lunch"
            accent="#2D6A4F"
          />
          <MealCard
            recipe={suggestions.dinner}
            label="Dinner"
            accent="#7C3AED"
          />
        </div>
      </div>

      {/* Quick Tags */}
      <div className="mt-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-3">Quick Picks</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "⚡ Under 15 min", filter: "quick" },
            { label: "💪 High Protein", filter: "high-protein" },
            { label: "🌱 Vegan", filter: "vegan" },
            { label: "🍲 One Pot", filter: "one-pot" },
          ].map(({ label, filter }) => (
            <button
              key={filter}
              onClick={() => navigate(`/suggestions?tag=${filter}`)}
              className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 
                         card-shadow active:scale-95 transition-transform"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
