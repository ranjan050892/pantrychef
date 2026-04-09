import { IngredientOption } from "../types";

export const INGREDIENT_OPTIONS: IngredientOption[] = [
  // Vegetables
  { key: "onion", label: "Onion", emoji: "🧅", category: "vegetables" },
  { key: "tomato", label: "Tomato", emoji: "🍅", category: "vegetables" },
  { key: "potato", label: "Potato", emoji: "🥔", category: "vegetables" },
  { key: "green-chili", label: "Green Chili", emoji: "🌶️", category: "vegetables" },
  { key: "capsicum", label: "Capsicum", emoji: "🫑", category: "vegetables" },
  { key: "cauliflower", label: "Cauliflower", emoji: "🥦", category: "vegetables" },
  { key: "peas", label: "Peas", emoji: "🫛", category: "vegetables" },
  { key: "spinach", label: "Spinach", emoji: "🥬", category: "vegetables" },
  { key: "bhindi", label: "Bhindi (Okra)", emoji: "🥒", category: "vegetables" },
  { key: "baingan", label: "Baingan", emoji: "🍆", category: "vegetables" },
  { key: "carrot", label: "Carrot", emoji: "🥕", category: "vegetables" },
  { key: "mushroom", label: "Mushroom", emoji: "🍄", category: "vegetables" },
  { key: "beans", label: "French Beans", emoji: "🫘", category: "vegetables" },
  { key: "cabbage", label: "Cabbage", emoji: "🥬", category: "vegetables" },
  { key: "ginger", label: "Ginger", emoji: "🫚", category: "vegetables" },
  { key: "garlic", label: "Garlic", emoji: "🧄", category: "vegetables" },
  { key: "coriander", label: "Coriander", emoji: "🌿", category: "vegetables" },
  { key: "lemon", label: "Lemon", emoji: "🍋", category: "vegetables" },

  // Protein
  { key: "egg", label: "Egg", emoji: "🥚", category: "protein" },
  { key: "chicken", label: "Chicken", emoji: "🍗", category: "protein" },
  { key: "chana", label: "Chana (Chickpeas)", emoji: "🫘", category: "protein" },
  { key: "rajma", label: "Rajma (Kidney Beans)", emoji: "🫘", category: "protein" },
  { key: "toor-dal", label: "Toor Dal", emoji: "🥣", category: "protein" },
  { key: "moong-dal", label: "Moong Dal", emoji: "🥣", category: "protein" },
  { key: "masoor-dal", label: "Masoor Dal", emoji: "🥣", category: "protein" },
  { key: "urad-dal", label: "Urad Dal", emoji: "🥣", category: "protein" },
  { key: "besan", label: "Besan (Gram Flour)", emoji: "🌾", category: "protein" },

  // Dairy
  { key: "paneer", label: "Paneer", emoji: "🧀", category: "dairy" },
  { key: "milk", label: "Milk", emoji: "🥛", category: "dairy" },
  { key: "curd", label: "Curd (Yogurt)", emoji: "🥛", category: "dairy" },
  { key: "butter", label: "Butter", emoji: "🧈", category: "dairy" },
  { key: "cream", label: "Cream", emoji: "🍶", category: "dairy" },
  { key: "ghee", label: "Ghee", emoji: "🧈", category: "dairy" },

  // Pantry
  { key: "rice", label: "Rice", emoji: "🍚", category: "pantry" },
  { key: "atta", label: "Atta (Wheat Flour)", emoji: "🌾", category: "pantry" },
  { key: "bread", label: "Bread", emoji: "🍞", category: "pantry" },
  { key: "poha", label: "Poha (Flattened Rice)", emoji: "🍚", category: "pantry" },
  { key: "suji", label: "Suji (Semolina)", emoji: "🌾", category: "pantry" },
  { key: "maggi", label: "Maggi Noodles", emoji: "🍜", category: "pantry" },
  { key: "maida", label: "Maida", emoji: "🌾", category: "pantry" },
  { key: "oil", label: "Cooking Oil", emoji: "🫗", category: "pantry" },
  { key: "cashew", label: "Cashew", emoji: "🥜", category: "pantry" },

  // Spices (assumed available by default, but selectable)
  { key: "cumin", label: "Cumin (Jeera)", emoji: "🌰", category: "spices" },
  { key: "turmeric", label: "Turmeric", emoji: "🟡", category: "spices" },
  { key: "red-chili", label: "Red Chili Powder", emoji: "🌶️", category: "spices" },
  { key: "garam-masala", label: "Garam Masala", emoji: "🫙", category: "spices" },
  { key: "mustard-seeds", label: "Mustard Seeds", emoji: "🟡", category: "spices" },
  { key: "curry-leaves", label: "Curry Leaves", emoji: "🍃", category: "spices" },
  { key: "coriander-powder", label: "Coriander Powder", emoji: "🫙", category: "spices" },
];

export const CATEGORY_LABELS: Record<string, string> = {
  vegetables: "Vegetables & Herbs",
  protein: "Protein & Lentils",
  dairy: "Dairy",
  pantry: "Pantry Staples",
  spices: "Spices",
};

export const CATEGORY_ORDER: string[] = [
  "vegetables",
  "protein",
  "dairy",
  "pantry",
  "spices",
];
