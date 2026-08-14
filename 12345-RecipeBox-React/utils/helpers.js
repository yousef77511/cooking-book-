/**
 * helpers.js - Array methods (map / filter / reduce) for search & filter
 * Uses try/catch/finally and throws a Custom Error on invalid input
 */

export class RecipeError extends Error {
  constructor(message) {
    super(message);
    this.name = "RecipeError";
  }
}

/**
 * Search recipes by title (case-insensitive partial match).
 * Uses Array.filter
 * @param {Array} recipes
 * @param {string} query
 * @returns {Array}
 */
export function searchRecipes(recipes, query) {
  try {
    if (!Array.isArray(recipes)) {
      throw new RecipeError("searchRecipes expects an array of recipes.");
    }
    if (typeof query !== "string") {
      throw new RecipeError("Search query must be a string.");
    }
    const q = query.trim().toLowerCase();
    if (q === "") return recipes;

    return recipes.filter((recipe) => {
      if (!recipe || typeof recipe.title !== "string") return false;
      return recipe.title.toLowerCase().includes(q);
    });
  } catch (err) {
    if (err instanceof RecipeError) throw err;
    throw new RecipeError(`Search failed: ${err.message}`);
  } finally {
    // Cleanup / logging hook if needed
  }
}

/**
 * Filter recipes by category and/or difficulty.
 * Uses Array.filter
 * @param {Array} recipes
 * @param {{ category?: string, difficulty?: string }} filters
 * @returns {Array}
 */
export function filterRecipes(recipes, filters = {}) {
  try {
    if (!Array.isArray(recipes)) {
      throw new RecipeError("filterRecipes expects an array of recipes.");
    }
    const { category, difficulty } = filters;

    return recipes.filter((recipe) => {
      if (!recipe) return false;
      let match = true;
      if (category && category !== "All" && recipe.category !== category) {
        match = false;
      }
      if (
        difficulty &&
        difficulty !== "All" &&
        recipe.difficulty !== difficulty
      ) {
        match = false;
      }
      return match;
    });
  } catch (err) {
    if (err instanceof RecipeError) throw err;
    throw new RecipeError(`Filter failed: ${err.message}`);
  } finally {
    // Cleanup hook
  }
}

/**
 * Get a summary of recipes (count per difficulty / category) using reduce.
 * @param {Array} recipes
 * @returns {object}
 */
export function getRecipeSummary(recipes) {
  try {
    if (!Array.isArray(recipes)) {
      throw new RecipeError("getRecipeSummary expects an array of recipes.");
    }

    return recipes.reduce(
      (acc, recipe) => {
        if (!recipe) return acc;
        acc.total += 1;
        acc.byDifficulty[recipe.difficulty] =
          (acc.byDifficulty[recipe.difficulty] || 0) + 1;
        acc.byCategory[recipe.category] =
          (acc.byCategory[recipe.category] || 0) + 1;
        return acc;
      },
      {
        total: 0,
        byDifficulty: {},
        byCategory: {},
      }
    );
  } catch (err) {
    if (err instanceof RecipeError) throw err;
    throw new RecipeError(`Summary failed: ${err.message}`);
  } finally {
    // Cleanup hook
  }
}

/**
 * Map recipes to a simple list of titles (demo of map).
 * @param {Array} recipes
 * @returns {string[]}
 */
export function mapRecipeTitles(recipes) {
  try {
    if (!Array.isArray(recipes)) {
      throw new RecipeError("mapRecipeTitles expects an array of recipes.");
    }
    return recipes.map((r) => (r && r.title ? r.title : "Untitled"));
  } catch (err) {
    if (err instanceof RecipeError) throw err;
    throw new RecipeError(`Map titles failed: ${err.message}`);
  } finally {
    // Cleanup hook
  }
}
