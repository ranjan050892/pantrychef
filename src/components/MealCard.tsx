import { useNavigate } from "react-router-dom";
import { Recipe } from "../types";

interface MealCardProps {
  recipe: Recipe;
  label: string;
  accent: string;
}

export function MealCard({ recipe, label, accent }: MealCardProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      className="w-full text-left bg-white rounded-2xl p-4 card-shadow active:scale-[0.98] transition-transform"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span
            className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2"
            style={{ backgroundColor: accent + "18", color: accent }}
          >
            {label}
          </span>
          <h3 className="font-bold text-gray-900 text-base truncate">
            {recipe.emoji} {recipe.name}
          </h3>
          {recipe.nameHindi && (
            <p className="text-xs text-gray-400 mt-0.5">{recipe.nameHindi}</p>
          )}
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <ClockIcon />
              {recipe.timeMinutes} min
            </span>
            <span className="flex items-center gap-1">
              <DifficultyDot difficulty={recipe.difficulty} />
              {recipe.difficulty}
            </span>
          </div>
        </div>
        <div className="text-4xl flex-shrink-0">{recipe.emoji}</div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {recipe.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-50 text-gray-500"
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  );
}

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function DifficultyDot({ difficulty }: { difficulty: string }) {
  const color = difficulty === "easy" ? "#2D6A4F" : "#E85D04";
  return (
    <span
      className="inline-block w-1.5 h-1.5 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}
