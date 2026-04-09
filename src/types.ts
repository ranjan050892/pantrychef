export interface Recipe {
  id: string;
  name: string;
  nameHindi?: string;
  ingredients: IngredientItem[];
  steps: string[];
  timeMinutes: number;
  servings: number;
  meal: MealType[];
  tags: Tag[];
  difficulty: "easy" | "medium";
  emoji: string;
}

export interface IngredientItem {
  name: string;
  quantity: string;
  key: string; // normalized key for matching
  optional?: boolean;
}

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export type Tag =
  | "veg"
  | "non-veg"
  | "vegan"
  | "high-protein"
  | "quick"
  | "one-pot"
  | "comfort"
  | "healthy"
  | "spicy";

export interface IngredientOption {
  key: string;
  label: string;
  emoji: string;
  category: IngredientCategory;
}

export type IngredientCategory =
  | "vegetables"
  | "protein"
  | "dairy"
  | "pantry"
  | "spices";

export interface MatchResult {
  recipe: Recipe;
  matchedCount: number;
  totalRequired: number;
  matchPercent: number;
  missingIngredients: IngredientItem[];
}

export interface AnalyticsEvent {
  type: string;
  data: Record<string, unknown>;
  timestamp: number;
}
