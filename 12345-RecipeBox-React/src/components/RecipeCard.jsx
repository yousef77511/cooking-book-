import "./RecipeCard.css";

/**
 * RecipeCard - displays a single recipe via Props (JSX only, no DOM methods)
 */
function RecipeCard({ recipe, onEdit, onDelete, onStartTimer }) {
  if (!recipe) return null;

  const ingredientCount = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.length
    : 0;

  const difficultyClass = `difficulty-${(recipe.difficulty || "Easy").toLowerCase()}`;

  return (
    <article className={`recipe-card ${difficultyClass}`}>
      <header className="recipe-card-header">
        <h3 className="recipe-title">{recipe.title}</h3>
        <span className={`badge ${difficultyClass}`}>{recipe.difficulty}</span>
      </header>

      <div className="recipe-meta">
        <span className="meta-item">
          <strong>{ingredientCount}</strong> ingredient
          {ingredientCount !== 1 ? "s" : ""}
        </span>
        <span className="meta-item">
          <strong>{recipe.cookTime}</strong> min
        </span>
        <span className="meta-item category">{recipe.category}</span>
      </div>

      <div className="recipe-actions">
        {onStartTimer && (
          <button
            type="button"
            className="btn btn-timer"
            onClick={() => onStartTimer(recipe)}
            title="Start cooking timer"
          >
            ⏱ Start Timer
          </button>
        )}
        {onEdit && (
          <button
            type="button"
            className="btn btn-edit"
            onClick={() => onEdit(recipe)}
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            className="btn btn-delete"
            onClick={() => onDelete(recipe.id)}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}

export default RecipeCard;
