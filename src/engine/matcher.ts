import { Recipe, MatchResult, MealType } from "../types";
import { RECIPES } from "../data/recipes";

const SPICE_KEYS = new Set([
  "cumin",
  "turmeric",
  "red-chili",
  "garam-masala",
  "mustard-seeds",
  "curry-leaves",
  "coriander-powder",
  "oil",
  "ghee",
  "salt",
]);

export function matchRecipes(
  selectedKeys: string[],
  options?: {
    meal?: MealType;
    maxResults?: number;
    tags?: string[];
  }
): MatchResult[] {
  const selected = new Set(selectedKeys);
  const maxResults = options?.maxResults ?? 5;

  let pool = RECIPES;

  if (options?.meal) {
    pool = pool.filter((r) => r.meal.includes(options.meal!));
  }
  if (options?.tags?.length) {
    pool = pool.filter((r) => options.tags!.some((t) => r.tags.includes(t as never)));
  }

  const results: MatchResult[] = pool.map((recipe) => {
    const requiredIngredients = recipe.ingredients.filter(
      (ing) => !ing.optional && !SPICE_KEYS.has(ing.key)
    );
    const totalRequired = requiredIngredients.length;

    const matchedCount = requiredIngredients.filter((ing) =>
      selected.has(ing.key)
    ).length;

    const missingIngredients = recipe.ingredients.filter(
      (ing) => !selected.has(ing.key) && !SPICE_KEYS.has(ing.key) && !ing.optional
    );

    const matchPercent = totalRequired > 0 ? (matchedCount / totalRequired) * 100 : 0;

    return { recipe, matchedCount, totalRequired, matchPercent, missingIngredients };
  });

  return results
    .filter((r) => r.matchPercent >= 40)
    .sort((a, b) => {
      // Primary: match percentage (desc)
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      // Secondary: simplicity — fewer total minutes (asc)
      if (a.recipe.timeMinutes !== b.recipe.timeMinutes)
        return a.recipe.timeMinutes - b.recipe.timeMinutes;
      // Tertiary: easier difficulty first
      if (a.recipe.difficulty !== b.recipe.difficulty)
        return a.recipe.difficulty === "easy" ? -1 : 1;
      return 0;
    })
    .slice(0, maxResults);
}

export function getTodaySuggestions(): {
  breakfast: Recipe;
  lunch: Recipe;
  dinner: Recipe;
} {
  const today = new Date();
  const dayOfYear =
    Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );

  const pick = (meal: MealType): Recipe => {
    const pool = RECIPES.filter((r) => r.meal.includes(meal));
    return pool[dayOfYear % pool.length];
  };

  return {
    breakfast: pick("breakfast"),
    lunch: pick("lunch"),
    dinner: pick("dinner"),
  };
}

export function getRecipeById(id: string): Recipe | undefined {
  return RECIPES.find((r) => r.id === id);
}
