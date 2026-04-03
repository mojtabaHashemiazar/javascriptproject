'use strict';

const cakeRecipes = require("./cake-recipes.json");

function getUniqueAuthors(recipes) {
  const authors = [];

  recipes.forEach(function(recipe) {
    if (!authors.includes(recipe.Author)) {
      authors.push(recipe.Author);
    }
  });

  return authors;
}

console.log("=== Unique Authors ===");
console.log(getUniqueAuthors(cakeRecipes));


function printRecipeNames(recipes) {
  if (recipes.length === 0) {
    console.log("No recipes found.");
    return;
  }

  recipes.forEach(function({ Name }) {
    console.log(Name);
  });
}

console.log("\n=== All Cake Recipe Names ===");
printRecipeNames(cakeRecipes);


function getRecipesByAuthor(recipes, author) {
  return recipes.filter(function(recipe) {
    return recipe.Author === author;
  });
}

console.log("\n=== Recipes by Mary Cadogan ===");
const marysRecipes = getRecipesByAuthor(cakeRecipes, "Mary Cadogan");
printRecipeNames(marysRecipes);


function getRecipesByIngredient(recipes, ingredient) {
  return recipes.filter(function(recipe) {
    return recipe.Ingredients.some(function(item) {
      return item.includes(ingredient);
    });
  });
}

console.log("\n=== Recipes containing '140g caster sugar' ===");
const sugarRecipes = getRecipesByIngredient(cakeRecipes, "140g caster sugar");
printRecipeNames(sugarRecipes);


function getRecipeByName(recipes, name) {
  const found = recipes.find(function(recipe) {
    return recipe.Name.includes(name);
  });

  return found || null;
}

console.log("\n=== Search for 'Christmas cake' ===");
const foundRecipe = getRecipeByName(cakeRecipes, "Christmas cake");
console.log(foundRecipe);


function getAllIngredients(recipes) {
  return recipes.reduce(function(allIngredients, recipe) {
    return allIngredients.concat(recipe.Ingredients);
  }, []);
}

console.log("\n=== All Ingredients from Mary Cadogan's Recipes ===");
console.log(getAllIngredients(marysRecipes));


let savedRecipes = [];


const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  return parseInt(choice);
}


let choice;

do {
  choice = displayMenu();

  switch (choice) {

    case 1:
      console.log("\n=== All Authors ===");
      const allAuthors = getUniqueAuthors(cakeRecipes);
      allAuthors.forEach(function(author) {
        console.log(author);
      });
      break;

    case 2:
      const authorName = prompt("Enter the author's name: ");
      const recipesByAuthor = getRecipesByAuthor(cakeRecipes, authorName);
      console.log("\n=== Recipes by " + authorName + " ===");
      printRecipeNames(recipesByAuthor);
      break;

    case 3:
      const ingredientName = prompt("Enter the ingredient name: ");
      const recipesByIngredient = getRecipesByIngredient(cakeRecipes, ingredientName);
      console.log("\n=== Recipes containing '" + ingredientName + "' ===");
      printRecipeNames(recipesByIngredient);
      break;

    case 4:
      const recipeName = prompt("Enter the recipe name: ");
      const recipe = getRecipeByName(cakeRecipes, recipeName);

      if (recipe) {
        console.log("\n=== Recipe Found ===");
        console.log(recipe);

        const saveChoice = prompt("Do you want to save this recipe? (yes/no): ");
        if (saveChoice === "yes") {
          savedRecipes.push(recipe);
          console.log("Recipe saved!");
        }
      } else {
        console.log("No recipe found with that name.");
      }
      break;

    case 5:
      if (savedRecipes.length === 0) {
        console.log("No saved recipes yet. Please save a recipe first (option 4).");
      } else {
        console.log("\n=== All Ingredients from Saved Recipes ===");
        const allIngredients = getAllIngredients(savedRecipes);
        allIngredients.forEach(function(ingredient) {
          console.log(ingredient);
        });
      }
      break;

    case 0:
      console.log("Exiting...");
      break;

    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }

} while (choice !== 0);
