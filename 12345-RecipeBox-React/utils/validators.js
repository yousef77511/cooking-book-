/**
 * validators.js - Regular Expressions for recipe title and cook time
 */

// Title: non-empty, at least 2 characters, letters/numbers/spaces/punctuation common in titles
const TITLE_REGEX = /^[\w\s\-.,'!?&()]{2,100}$/;

// Cook time: positive integer (minutes), e.g. 15, 45, 120
const COOK_TIME_REGEX = /^[1-9]\d*$/;

/**
 * Validates a recipe title.
 * @param {string} title
 * @returns {{ valid: boolean, message: string }}
 */
export function validateTitle(title) {
  if (title === null || title === undefined || String(title).trim() === "") {
    return { valid: false, message: "Title cannot be empty." };
  }
  const trimmed = String(title).trim();
  if (!TITLE_REGEX.test(trimmed)) {
    return {
      valid: false,
      message:
        "Title must be 2–100 characters and may contain letters, numbers, spaces and basic punctuation.",
    };
  }
  return { valid: true, message: "" };
}

/**
 * Validates cook time (minutes).
 * @param {string|number} cookTime
 * @returns {{ valid: boolean, message: string }}
 */
export function validateCookTime(cookTime) {
  const str = String(cookTime).trim();
  if (str === "") {
    return { valid: false, message: "Cook time is required." };
  }
  if (!COOK_TIME_REGEX.test(str)) {
    return {
      valid: false,
      message: "Cook time must be a positive whole number (minutes).",
    };
  }
  return { valid: true, message: "" };
}

/**
 * Validates the whole form before submit.
 * @param {object} formData
 * @returns {{ valid: boolean, errors: object }}
 */
export function validateRecipeForm(formData) {
  const errors = {};
  const titleResult = validateTitle(formData.title);
  if (!titleResult.valid) errors.title = titleResult.message;

  const cookResult = validateCookTime(formData.cookTime);
  if (!cookResult.valid) errors.cookTime = cookResult.message;

  if (!formData.ingredients || String(formData.ingredients).trim() === "") {
    errors.ingredients = "Ingredients are required.";
  }

  if (!formData.instructions || String(formData.instructions).trim() === "") {
    errors.instructions = "Instructions are required.";
  }

  if (!formData.category || String(formData.category).trim() === "") {
    errors.category = "Category is required.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
