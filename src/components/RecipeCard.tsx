import { useNavigate } from "react-router-dom";
import { MatchResult } from "../types";

interface RecipeCardProps {
  result: MatchResult;
}

export function RecipeCard({ result }: RecipeCardProps) {
  const navigate = useNavigate();
  const { recipe, matchPercent, missingIngredients } = result;

  return (
    <button
      onClick={() => navigate(`/recipe/${recipe.id}`)}
      className="w-full text-left bg-white rounded-2xl p-4 card-shadow active:scale-[0.98] transition-transform"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-gray-900 text-base">
            {recipe.emoji} {recipe.name}
          </h3>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
            <span>{recipe.timeMinutes} min</span>
            <span>{recipe.difficulty}</span>
            <span
              className={`font-semibold ${
                matchPercent === 100 ? "text-forest-500" : "text-brand-500"
              }`}
            >
              {Math.round(matchPercent)}% match
            </span>
          </div>
        </div>
        <div className="relative flex-shrink-0">
          <MatchRing percent={matchPercent} />
        </div>
      </div>

      {missingIngredients.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-50">
          <p className="text-[11px] text-gray-400 mb-1.5">Missing:</p>
          <div className="flex flex-wrap gap-1.5">
            {missingIngredients.map((ing) => (
              <span
                key={ing.key}
                className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-red-50 text-red-400"
              >
                {ing.name.split("(")[0].trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </button>
  );
}

function MatchRing({ percent }: { percent: number }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const color = percent === 100 ? "#2D6A4F" : percent >= 70 ? "#E85D04" : "#FB923C";

  return (
    <svg width="48" height="48" viewBox="0 0 48 48">
      <circle
        cx="24"
        cy="24"
        r={radius}
        fill="none"
        stroke="#F3F4F6"
        strokeWidth="3"
      />
      <circle
        cx="24"
        cy="24"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 24 24)"
      />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        dominantBaseline="middle"
        className="text-[10px] font-bold"
        fill={color}
      >
        {Math.round(percent)}%
      </text>
    </svg>
  );
}
