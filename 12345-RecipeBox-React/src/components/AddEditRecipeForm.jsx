import { useState, useEffect } from "react";
import {
  validateTitle,
  validateCookTime,
  validateRecipeForm,
} from "../../utils/validators.js";
import Recipe from "../../utils/Recipe.js";
import "./AddEditRecipeForm.css";

/**
 * Single form component used for both Add and Edit modes.
 * Controlled fields with useState. Reuses Task 1 Recipe constructor.
 */
function AddEditRecipeForm({
  recipeToEdit = null, // null = Add mode, otherwise Edit mode
  onSave,
  onCancel,
}) {
  const isEdit = Boolean(recipeToEdit);

  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [category, setCategory] = useState("Main");
  const [difficulty, setDifficulty] = useState("Easy");

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Pre-fill when editing
  useEffect(() => {
    if (recipeToEdit) {
      setTitle(recipeToEdit.title || "");
      setIngredients(
        Array.isArray(recipeToEdit.ingredients)
          ? recipeToEdit.ingredients.join("\n")
          : ""
      );
      setInstructions(recipeToEdit.instructions || "");
      setCookTime(String(recipeToEdit.cookTime ?? ""));
      setCategory(recipeToEdit.category || "Main");
      setDifficulty(recipeToEdit.difficulty || "Easy");
      setErrors({});
      setTouched({});
    } else {
      // Reset for Add mode
      setTitle("");
      setIngredients("");
      setInstructions("");
      setCookTime("");
      setCategory("Main");
      setDifficulty("Easy");
      setErrors({});
      setTouched({});
    }
  }, [recipeToEdit]);

  // Real-time validation feedback
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const getTitleError = () => {
    if (!touched.title) return "";
    return validateTitle(title).message;
  };

  const getCookTimeError = () => {
    if (!touched.cookTime) return "";
    return validateCookTime(cookTime).message;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all as touched
    setTouched({
      title: true,
      ingredients: true,
      instructions: true,
      cookTime: true,
      category: true,
    });

    const formData = {
      title,
      ingredients,
      instructions,
      cookTime,
      category,
    };

    const { valid, errors: formErrors } = validateRecipeForm(formData);
    setErrors(formErrors);

    if (!valid) return;

    // Parse ingredients (one per line)
    const ingredientsList = ingredients
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (isEdit) {
      // Update the EXISTING object created by the Task 1 constructor — do not create a new copy
      recipeToEdit.title = title.trim();
      recipeToEdit.ingredients = ingredientsList;
      recipeToEdit.instructions = instructions.trim();
      recipeToEdit.cookTime = Number(cookTime);
      recipeToEdit.category = category;
      try {
        recipeToEdit.difficulty = difficulty; // uses setter
      } catch (err) {
        setErrors({ difficulty: err.message });
        return;
      }
      onSave(recipeToEdit);
    } else {
      // Create NEW Recipe via the Task 1 Constructor
      try {
        const newRecipe = new Recipe({
          title: title.trim(),
          ingredients: ingredientsList,
          instructions: instructions.trim(),
          cookTime: Number(cookTime),
          category,
          difficulty,
        });
        onSave(newRecipe);
      } catch (err) {
        setErrors({ difficulty: err.message });
      }
    }
  };

  return (
    <form className="recipe-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEdit ? "Edit Recipe" : "Add New Recipe"}</h2>

      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => handleBlur("title")}
          placeholder="e.g. Classic Pancakes"
          className={getTitleError() || errors.title ? "invalid" : ""}
        />
        {(getTitleError() || errors.title) && (
          <span className="error-msg">{getTitleError() || errors.title}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="ingredients">Ingredients * (one per line)</label>
        <textarea
          id="ingredients"
          rows={5}
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          onBlur={() => handleBlur("ingredients")}
          placeholder={"2 cups flour\n2 eggs\n1 cup milk"}
          className={errors.ingredients ? "invalid" : ""}
        />
        {errors.ingredients && (
          <span className="error-msg">{errors.ingredients}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="instructions">Instructions *</label>
        <textarea
          id="instructions"
          rows={5}
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          onBlur={() => handleBlur("instructions")}
          placeholder="Step-by-step cooking instructions..."
          className={errors.instructions ? "invalid" : ""}
        />
        {errors.instructions && (
          <span className="error-msg">{errors.instructions}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="cookTime">Cook Time (minutes) *</label>
          <input
            id="cookTime"
            type="text"
            inputMode="numeric"
            value={cookTime}
            onChange={(e) => setCookTime(e.target.value)}
            onBlur={() => handleBlur("cookTime")}
            placeholder="e.g. 30"
            className={getCookTimeError() || errors.cookTime ? "invalid" : ""}
          />
          {(getCookTimeError() || errors.cookTime) && (
            <span className="error-msg">
              {getCookTimeError() || errors.cookTime}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Breakfast">Breakfast</option>
            <option value="Main">Main</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Side">Side</option>
            <option value="Soup">Soup</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
          {errors.difficulty && (
            <span className="error-msg">{errors.difficulty}</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEdit ? "Update Recipe" : "Add Recipe"}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AddEditRecipeForm;
