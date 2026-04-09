import { Routes, Route } from "react-router-dom";
import { BottomNav } from "./components/BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { IngredientsScreen } from "./screens/IngredientsScreen";
import { SuggestionsScreen } from "./screens/SuggestionsScreen";
import { RecipeDetailScreen } from "./screens/RecipeDetailScreen";
import { GroceryScreen } from "./screens/GroceryScreen";

export default function App() {
  return (
    <div className="min-h-screen bg-cream pb-20 safe-top">
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/cook" element={<IngredientsScreen />} />
        <Route path="/suggestions" element={<SuggestionsScreen />} />
        <Route path="/recipe/:id" element={<RecipeDetailScreen />} />
        <Route path="/grocery" element={<GroceryScreen />} />
      </Routes>
      <BottomNav />
    </div>
  );
}
