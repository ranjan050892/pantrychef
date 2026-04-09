const SELECTED_KEY = "pantrychef_selected_ingredients";
const GROCERY_KEY = "pantrychef_grocery";

export function saveSelectedIngredients(keys: string[]) {
  localStorage.setItem(SELECTED_KEY, JSON.stringify(keys));
}

export function loadSelectedIngredients(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SELECTED_KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveGroceryList(items: string[]) {
  localStorage.setItem(GROCERY_KEY, JSON.stringify(items));
}

export function loadGroceryList(): string[] {
  try {
    return JSON.parse(localStorage.getItem(GROCERY_KEY) || "[]");
  } catch {
    return [];
  }
}
