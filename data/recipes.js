// All the app's content lives here. To add a recipe, copy one object and change it.
// No database needed: pages read straight from this file.

export const categories = [
  { slug: "malay", name: "Malay" },
  { slug: "chinese", name: "Chinese" },
  { slug: "korean", name: "Korean" },
  { slug: "italian", name: "Italian" },
  { slug: "western", name: "Western" },
];

export const recipes = [
  {
    id: "shrimp-fra-diavolo",
    category: "italian",
    name: "Shrimp Fra Diavolo",
    image: "/images/photos/shrimp-fra-diavolo.png",
    ingredients: [
      "1 lb shrimp, peeled and deveined",
      "1/2 teaspoon red pepper flakes",
      "2 tablespoons lemon juice (divided)",
      "Salt to taste",
      "1 can (14.5 oz) of crushed tomatoes or 4 fresh Roma tomatoes, blended until smooth",
      "2 tablespoons butter",
      "2 tablespoons olive oil",
      "1 onion, finely chopped",
      "4 garlic cloves, minced",
      "2 plum tomatoes, chopped",
      "1 tablespoon fresh basil, chopped",
      "1 tablespoon fresh parsley, chopped",
      "1 teaspoon dried oregano",
      "1/2 cup vegetable or chicken broth",
    ],
    steps: [
      "Combine shrimp, red pepper flakes, 1 tablespoon lemon juice, and salt in a resealable bag. Toss to coat, seal, and marinate for 1 hour.",
      "If using fresh Roma tomatoes, blend them until smooth.",
      "Melt butter in a pan over medium-low heat. Add shrimp, increase heat to medium, and cook until slightly browned, about 1.5 minutes. Remove shrimp and set aside.",
      "Add a splash of lemon juice to the pan and scrape the bottom. Pour in olive oil.",
      "Saute onion until translucent, about 5 minutes. Add garlic and cook for 30 seconds. Pour in remaining lemon juice and reduce by half, 6-8 minutes.",
      "Add blended tomatoes, chopped plum tomatoes, basil, parsley, and oregano. Simmer on medium-low, stirring frequently, for 25 minutes.",
      "Return shrimp to the pan and cook until heated through, about 5 minutes.",
    ],
    tips: [
      "Ensure shrimp are evenly coated and marinate for no longer than 1 hour.",
      "Blend Roma tomatoes until smooth or use high-quality canned crushed tomatoes.",
      "Start with medium-low heat for the butter, then increase to medium. Cook shrimp until slightly browned, about 1.5 minutes.",
      "Scrape the pan with a wooden spoon after adding lemon juice. You can use broth instead for a milder flavor.",
      "Finely chop onions and add garlic for only 30 seconds to avoid burning.",
      "Simmer gently, stirring frequently, for 25 minutes.",
      "Add shrimp back in at the end and heat through for about 5 minutes.",
    ],
    extraTips: [
      "Use fresh herbs for best flavor.",
      "Adjust seasoning before adding shrimp back in.",
      "Serve immediately over pasta or with crusty bread.",
    ],
    timerMinutes: 45,
  },
  {
    id: "traditional-lasagna",
    category: "italian",
    name: "Traditional Lasagna",
    image: "/images/photos/traditional-lasagna.png",
    ingredients: [
      "12 lasagna noodles",
      "1 lb ground beef",
      "1 onion, chopped",
      "3 garlic cloves, minced",
      "1 jar (24 oz) marinara sauce",
      "2 cups ricotta cheese",
      "1 egg",
      "2 cups shredded mozzarella",
      "1/2 cup grated parmesan",
      "1 teaspoon dried oregano",
      "Salt and pepper to taste",
    ],
    steps: [
      "Preheat the oven to 190°C (375°F). Cook the noodles until al dente, then drain.",
      "Brown the beef with the onion and garlic. Drain the fat, stir in the marinara and oregano, and simmer for 10 minutes.",
      "Mix the ricotta, egg, half the parmesan, salt and pepper in a bowl.",
      "Spread a thin layer of meat sauce in a baking dish. Layer noodles, ricotta mix, mozzarella and sauce. Repeat three times.",
      "Top with the remaining mozzarella and parmesan. Cover with foil and bake for 25 minutes.",
      "Remove the foil and bake 15 more minutes until bubbly and golden. Rest 10 minutes before slicing.",
    ],
    tips: [
      "Slightly undercook the noodles so they don't turn mushy in the oven.",
      "Let the lasagna rest before cutting so the layers hold together.",
    ],
    extraTips: ["Make it a day ahead: it slices even better cold and reheated."],
    timerMinutes: 40,
  },
  {
    id: "baked-italian-chicken-thighs",
    category: "italian",
    name: "Baked Italian Chicken Thighs",
    image: "/images/photos/baked-italian-chicken-thighs.png",
    ingredients: [
      "6 chicken thighs",
      "2 tablespoons olive oil",
      "1 teaspoon Italian seasoning",
      "1 teaspoon garlic powder",
      "1 cup marinara sauce",
      "1 cup shredded mozzarella",
      "Fresh basil to garnish",
      "Salt and pepper to taste",
    ],
    steps: [
      "Preheat the oven to 200°C (400°F).",
      "Rub the chicken with olive oil, Italian seasoning, garlic powder, salt and pepper.",
      "Sear skin-side down in an oven-safe pan for 5 minutes until golden.",
      "Flip, pour the marinara around the chicken, and bake for 25 minutes.",
      "Top with mozzarella and bake 5 more minutes until melted. Garnish with basil.",
    ],
    tips: [
      "Pat the chicken dry before seasoning for crispier skin.",
      "Chicken is done at 74°C (165°F) inside.",
    ],
    extraTips: ["Serve with pasta, rice or crusty bread to soak up the sauce."],
    timerMinutes: 35,
  },
];

// Small helper functions the pages use
export function getCategory(slug) {
  return categories.find((c) => c.slug === slug);
}

export function getRecipesByCategory(slug) {
  return recipes.filter((r) => r.category === slug);
}

export function getRecipe(id) {
  return recipes.find((r) => r.id === id);
}
