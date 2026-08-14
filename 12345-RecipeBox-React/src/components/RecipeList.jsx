import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import RecipeCard from "./RecipeCard";
import CookingTimer from "./CookingTimer";
import { searchRecipes, filterRecipes } from "../../utils/helpers.js";
import "./RecipeList.css";

function RecipeList({ recipes, onDelete, onUpdate }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [timerRecipe, setTimerRecipe] = useState(null);

  // Use helpers.js functions (map/filter/reduce based)
  const displayed = useMemo(() => {
    try {
      let result = searchRecipes(recipes, searchQuery);
      result = filterRecipes(result, {
        category: categoryFilter,
        difficulty: difficultyFilter,
      });
      return result;
    } catch {
      return recipes;
    }
  }, [recipes, searchQuery, categoryFilter, difficultyFilter]);

  const handleDelete = (id) => {
    // window.confirm before deletion
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe? This cannot be undone."
    );
    if (confirmed) {
      onDelete(id);
    }
    // If cancelled, recipe stays unchanged
  };

  const handleEdit = (recipe) => {
    navigate(`/recipe/edit/${recipe.id}`);
  };

  const handleStartTimer = (recipe) => {
    setTimerRecipe(recipe);
  };

  return (
    <div className="recipe-list-page">
      <div className="page-header">
        <h1>My Recipes</h1>
        <Link to="/recipe/new" className="btn-add">
          + Add Recipe
        </Link>
      </div>

      <div className="controls">
        <input
          type="search"
          placeholder="Search by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
          aria-label="Search recipes"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Main">Main</option>
          <option value="Dessert">Dessert</option>
          <option value="Snack">Snack</option>
          <option value="Side">Side</option>
          <option value="Soup">Soup</option>
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          aria-label="Filter by difficulty"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {recipes.length === 0 ? (
        <div className="empty-state">
          <p>No recipes yet.</p>
          <Link to="/recipe/new" className="btn-add">
            Create your first recipe
          </Link>
        </div>
      ) : displayed.length === 0 ? (
        <div className="empty-state">
          <p>No recipes match your search or filters.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {displayed.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStartTimer={handleStartTimer}
            />
          ))}
        </div>
      )}

      {timerRecipe && (
        <CookingTimer
          recipe={timerRecipe}
          onClose={() => setTimerRecipe(null)}
        />
      )}
    </div>
  );
}

export default RecipeList;
