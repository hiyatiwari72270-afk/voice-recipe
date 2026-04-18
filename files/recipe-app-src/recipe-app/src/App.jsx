import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";
import Login from "./components/Login";
import About from "./components/About";

export const RECIPES = [
  {
    id: 1,
    name: "Classic Pasta",
    emoji: "🍝",
    description: "A comforting Italian classic with rich tomato sauce and al dente pasta.",
    time: "20 min",
    difficulty: "Easy",
    steps: [
      "Boil 4 cups of salted water in a large pot over high heat.",
      "Add 200g of pasta and cook for 8–10 minutes until al dente.",
      "Meanwhile, heat olive oil in a pan over medium heat.",
      "Add 2 cloves of minced garlic and sauté for 1 minute until golden.",
      "Pour in 1 cup of tomato sauce and season with salt, pepper, and basil.",
      "Simmer the sauce for 5 minutes, stirring occasionally.",
      "Drain the pasta, reserving ½ cup of pasta water.",
      "Toss the pasta into the sauce, adding pasta water to loosen if needed.",
      "Serve hot, garnished with fresh basil and grated parmesan.",
    ],
  },
  {
    id: 2,
    name: "Masala Chai",
    emoji: "☕",
    description: "Fragrant Indian spiced tea with ginger, cardamom and creamy milk.",
    time: "10 min",
    difficulty: "Easy",
    steps: [
      "Measure 1 cup of water and 1 cup of milk into a small saucepan.",
      "Add 2 cardamom pods (lightly crushed), 1 small cinnamon stick, and 2 cloves.",
      "Add a small piece of fresh ginger, peeled and grated.",
      "Bring the mixture to a boil over medium-high heat.",
      "Add 2 teaspoons of loose-leaf black tea or 2 tea bags.",
      "Reduce heat and simmer for 3 minutes to let flavors infuse.",
      "Add sugar to taste (about 1–2 teaspoons).",
      "Strain the tea through a fine mesh sieve into cups.",
      "Serve hot and enjoy immediately.",
    ],
  },
  {
    id: 3,
    name: "Fluffy Omelette",
    emoji: "🍳",
    description: "Light and airy omelette with herbs — perfect for any meal.",
    time: "8 min",
    difficulty: "Easy",
    steps: [
      "Crack 2 large eggs into a bowl.",
      "Add a pinch of salt, pepper, and a splash of milk.",
      "Whisk vigorously for 30 seconds until frothy and well combined.",
      "Heat a non-stick pan over medium heat and add 1 teaspoon of butter.",
      "When butter starts to foam, pour in the egg mixture.",
      "Use a spatula to gently move the edges toward the center.",
      "Add your fillings (cheese, herbs, veggies) to one half.",
      "Fold the omelette in half and cook for 30 more seconds.",
      "Slide onto a plate and garnish with fresh herbs. Serve immediately.",
    ],
  },
  {
    id: 4,
    name: "Instant Maggi",
    emoji: "🍜",
    description: "The beloved dorm-room staple — quick, satisfying noodles in minutes.",
    time: "5 min",
    difficulty: "Easy",
    steps: [
      "Bring 1.5 cups of water to a boil in a small pot.",
      "Add the Maggi noodle cake to the boiling water.",
      "Cook for 2 minutes, stirring occasionally to separate the noodles.",
      "Open the tastemaker sachet and sprinkle it evenly over the noodles.",
      "Stir everything together until the masala is fully mixed in.",
      "Optionally add chopped vegetables, an egg, or butter for extra flavor.",
      "Cook for one more minute until the water is mostly absorbed.",
      "Serve hot directly from the pot or transfer to a bowl.",
    ],
  },
  {
    id: 5,
    name: "Avocado Toast",
    emoji: "🥑",
    description: "Creamy avocado on crispy toast — the modern classic brunch staple.",
    time: "7 min",
    difficulty: "Easy",
    steps: [
      "Toast 2 slices of sourdough or whole-grain bread until golden and crisp.",
      "While bread toasts, halve a ripe avocado and remove the pit.",
      "Scoop the avocado flesh into a bowl.",
      "Add a squeeze of lemon juice, salt, and red chili flakes.",
      "Mash with a fork to your preferred texture — chunky or smooth.",
      "Spread the avocado mixture generously over each toast slice.",
      "Top with optional garnishes: sliced cherry tomatoes, everything bagel spice, or a poached egg.",
      "Drizzle with olive oil and serve immediately.",
    ],
  },
  {
    id: 6,
    name: "Banana Smoothie",
    emoji: "🍌",
    description: "Thick, creamy banana smoothie — energizing and naturally sweet.",
    time: "5 min",
    difficulty: "Easy",
    steps: [
      "Peel 2 ripe bananas and break them into chunks.",
      "Add the banana chunks to a blender.",
      "Pour in 1 cup of cold milk (or almond/oat milk).",
      "Add 2 tablespoons of yogurt for creaminess.",
      "Optionally add 1 tablespoon of honey or peanut butter.",
      "Add 4–5 ice cubes for a chilled smoothie.",
      "Blend on high speed for 30–45 seconds until completely smooth.",
      "Pour into a glass and serve immediately with a straw.",
    ],
  },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const navigate = (target, recipe = null) => {
    setSelectedRecipe(recipe);
    setPage(target);
    setShowLogin(false);
  };

  if (showLogin) {
    return (
      <Login
        onLogin={() => { setIsLoggedIn(true); setShowLogin(false); }}
        onClose={() => setShowLogin(false)}
      />
    );
  }

  return (
    <div style={styles.app}>
      <Navbar
        page={page}
        navigate={navigate}
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setShowLogin(true)}
        onLogout={() => setIsLoggedIn(false)}
      />
      <main style={styles.main}>
        {page === "home" && <Home navigate={navigate} isLoggedIn={isLoggedIn} onLoginClick={() => setShowLogin(true)} />}
        {page === "recipes" && <RecipeList navigate={navigate} />}
        {page === "detail" && selectedRecipe && <RecipeDetail recipe={selectedRecipe} navigate={navigate} />}
        {page === "about" && <About />}
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "#0a0a0f",
    color: "#f0ede8",
    fontFamily: "'Georgia', 'Times New Roman', serif",
  },
  main: {
    paddingTop: "72px",
  },
};
