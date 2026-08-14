# 12345-RecipeBox-React

Personal Recipe Manager built with React (Vite).

## Features (Tasks 1–3)

- **Data Model**: `Recipe` class with getter/setter for difficulty (Easy/Medium/Hard only)
- **validators.js**: Regex validation for title & cook time
- **helpers.js**: `map` / `filter` / `reduce` + try/catch/finally + custom `RecipeError`
- **RecipeCard**: JSX-only display with difficulty-based styling
- **AddEditRecipeForm**: Single controlled form for Add & Edit
- **Shared state**: search, filter, add, edit, delete
- **Cooking Timer**: `useEffect` + `setInterval` with proper cleanup + alert at 0
- **Delete confirmation**: `window.confirm()`
- **localStorage** persistence
- **React Router**: shared Layout, list page, add/edit pages, custom 404

## Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal.

## Project structure

```
12345-RecipeBox-React/
├── utils/
│   ├── Recipe.js
│   ├── validators.js
│   └── helpers.js
├── src/
│   ├── components/
│   │   ├── RecipeCard.jsx
│   │   ├── AddEditRecipeForm.jsx
│   │   ├── RecipeList.jsx
│   │   ├── CookingTimer.jsx
│   │   ├── Layout.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json
```

Replace `12345` with your real Student ID before submission.
