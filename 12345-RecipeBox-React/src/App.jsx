import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import RecipeList from "./components/RecipeList";
import AddEditRecipeForm from "./components/AddEditRecipeForm";
import NotFound from "./components/NotFound";
import Recipe from "../utils/Recipe.js";
import "./App.css";

const STORAGE_KEY = "recipes";

// Sample data built with the Recipe class (Task 1)
function createSampleRecipes() {
  return [
    new Recipe({
      id: "sample-1",
      title: "Pancakes",
      ingredients: [
        "2 cups flour",
        "2 eggs",
        "1.5 cups milk",
        "2 tbsp sugar",
        "1 tsp baking powder",
      ],
      instructions:
        "Mix dry ingredients. Whisk in eggs and milk. Cook on a hot griddle until golden on both sides.",
      cookTime: 15,
      category: "Breakfast",
      difficulty: "Easy",
    }),
    new Recipe({
      id: "sample-2",
      title: "Koshari",
      ingredients: [
        "1 cup rice",
        "1 cup lentils",
        "1 cup pasta",
        "2 onions",
        "4 garlic cloves",
        "1 can chickpeas",
        "Tomato sauce",
        "Cumin",
        "Chili powder",
      ],
      instructions:
        "Cook rice, lentils and pasta separately. Fry onions until crispy. Combine with tomato-garlic sauce and chickpeas. Serve layered with crispy onions on top.",
      cookTime: 45,
      category: "Main",
      difficulty: "Medium",
    }),
    new Recipe({
      id: "sample-3",
      title: "Beef Wellington",
      ingredients: [
        "1.5 lb beef tenderloin",
        "Puff pastry",
        "Mushroom duxelles",
        "Prosciutto",
        "Dijon mustard",
        "Egg wash",
        "Thyme",
        "Salt",
        "Pepper",
        "Butter",
        "Shallots",
        "Garlic",
      ],
      instructions:
        "Sear the beef, brush with mustard. Wrap in prosciutto and duxelles, then puff pastry. Bake until pastry is golden and beef is medium-rare. Rest before slicing.",
      cookTime: 120,
      category: "Main",
      difficulty: "Hard",
    }),
  ];
}

function loadRecipesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.map((obj) => Recipe.fromPlainObject(obj));
  } catch {
    return null;
  }
}

function saveRecipesToStorage(recipes) {
  try {
    const data = recipes.map((r) => (r.toJSON ? r.toJSON() : r));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Failed to save recipes:", err);
  }
}

/** Wrapper that provides recipes state + handlers to pages */
function AppRoutes() {
  const [recipes, setRecipes] = useState(() => {
    const stored = loadRecipesFromStorage();
    return stored && stored.length > 0 ? stored : createSampleRecipes();
  });

  // Persist after every change
  useEffect(() => {
    saveRecipesToStorage(recipes);
  }, [recipes]);

  // Also load on mount (covers edge cases)
  useEffect(() => {
    const stored = loadRecipesFromStorage();
    if (stored && stored.length > 0) {
      setRecipes(stored);
    }
  }, []);

  const handleAdd = (newRecipe) => {
    setRecipes((prev) => [...prev, newRecipe]);
  };

  const handleUpdate = (updatedRecipe) => {
    setRecipes((prev) =>
      prev.map((r) => (r.id === updatedRecipe.id ? updatedRecipe : r))
    );
  };

  const handleDelete = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          index
          element={
            <RecipeList
              recipes={recipes}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          }
        />
        <Route
          path="recipe/new"
          element={<AddPage onAdd={handleAdd} />}
        />
        <Route
          path="recipe/edit/:id"
          element={<EditPage recipes={recipes} onUpdate={handleUpdate} />}
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

function AddPage({ onAdd }) {
  const navigate = useNavigate();
  return (
    <AddEditRecipeForm
      recipeToEdit={null}
      onSave={(recipe) => {
        onAdd(recipe);
        navigate("/");
      }}
      onCancel={() => navigate("/")}
    />
  );
}

function EditPage({ recipes, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <div className="not-found-inline">
        <p>Recipe not found.</p>
        <button type="button" onClick={() => navigate("/")}>
          Back to list
        </button>
      </div>
    );
  }

  return (
    <AddEditRecipeForm
      recipeToEdit={recipe}
      onSave={(updated) => {
        onUpdate(updated);
        navigate("/");
      }}
      onCancel={() => navigate("/")}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
