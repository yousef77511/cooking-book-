/**
 * Recipe class - Data Model for Recipe Box
 * Properties: id, title, ingredients, instructions, cookTime, category, difficulty
 * Getter/Setter for difficulty restricts values to Easy | Medium | Hard
 */

class Recipe {
  #difficulty;

  constructor({
    id = Date.now().toString() + Math.random().toString(36).slice(2, 9),
    title = "",
    ingredients = [],
    instructions = "",
    cookTime = 0,
    category = "Main",
    difficulty = "Easy",
  } = {}) {
    this.id = id;
    this.title = title;
    this.ingredients = Array.isArray(ingredients) ? ingredients : [];
    this.instructions = instructions;
    this.cookTime = Number(cookTime) || 0;
    this.category = category;
    this.difficulty = difficulty; // uses setter
  }

  get difficulty() {
    return this.#difficulty;
  }

  set difficulty(value) {
    const allowed = ["Easy", "Medium", "Hard"];
    if (!allowed.includes(value)) {
      throw new Error(
        `Invalid difficulty: "${value}". Only "Easy", "Medium", or "Hard" are allowed.`
      );
    }
    this.#difficulty = value;
  }

  // Helper to convert plain object (from localStorage) back to Recipe instance
  static fromPlainObject(obj) {
    return new Recipe(obj);
  }

  // Serialize for localStorage
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      ingredients: this.ingredients,
      instructions: this.instructions,
      cookTime: this.cookTime,
      category: this.category,
      difficulty: this.difficulty,
    };
  }
}

export default Recipe;
