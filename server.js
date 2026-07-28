import express from "express";

const app = express();

const PORT = 3005;

app.use(express.json());
app.get('/', (req, res) => {
  res.send('Welcome to our API for a "Digital Recipe Box" app!');
});

app.listen(PORT, () => {
  console.log(`Server is running in http://localhost:${PORT}`);
});

// Sample Data
let recipes = [
  { id: 1, name: "Classic Pancakes", cuisine: "American", prepTime: "15 mins" },
  { id: 2, name: "Spaghetti Carbonara", cuisine: "Italian", prepTime: "20 mins" },
  { id: 3, name: "Guacamole", cuisine: "Mexican", prepTime: "10 mins" }
];


// GET /recipes - Hämta alla recept
app.get("/recipes", (req, res) => {
  res.json(recipes);
});

// GET /recipes/:id - Hämta ett specifikt recept baserat på ID
app.get("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ meddelande: "Recept ej hittat" });
  }
  res.json(recipe);
});

// POST /recipes - Lägg till ett nytt recept
app.post("/recipes", (req, res) => {
  const newRecipe = {
    id: recipes.length + 1,
    name: req.body.name,
    cuisine: req.body.cuisine,
    prepTime: req.body.prepTime,
  };
  recipes.push(newRecipe);
  res.json({ message: "Recept tillagt framgångsrikt!", recipe: newRecipe });
});

// PUT /recipes/:id - Uppdatera ett befintligt recept
app.put("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) {
    return res.status(404).json({ message: "Recept ej hittat" });
  }
  recipe.name = req.body.name || recipe.name;
  recipe.cuisine = req.body.cuisine || recipe.cuisine;
  recipe.prepTime = req.body.prepTime || recipe.prepTime;
  res.json({ message: "Recept uppdaterat framgångsrikt!", recipe });
});

// DELETE /recipes/:id - Ta bort ett recept
app.delete("/recipes/:id", (req, res) => {
  const recipeId = parseInt(req.params.id);
  recipes = recipes.filter(r => r.id !== recipeId);
  res.json({ meddelande: "Recept borttaget framgångsrikt" });
});