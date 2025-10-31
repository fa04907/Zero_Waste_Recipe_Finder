import express from 'express';
import axios from 'axios';
import Recipe from '../models/Recipe.js';

const router = express.Router();

router.post('/search', async (req, res) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ message: 'Please provide ingredients' });
    }

    const ingredientString = ingredients.join(',');
    const apiKey = process.env.SPOONACULAR_API_KEY;

    const response = await axios.get(
      `https://api.spoonacular.com/recipes/findByIngredients`,
      {
        params: {
          apiKey,
          ingredients: ingredientString,
          number: 12,
          ranking: 2,
          ignorePantry: true
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error('Error searching recipes:', error.message);
    res.status(500).json({
      message: 'Error searching recipes',
      error: error.message
    });
  }
});

router.get('/details/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const apiKey = process.env.SPOONACULAR_API_KEY;

    const response = await axios.get(
      `https://api.spoonacular.com/recipes/${id}/information`,
      {
        params: {
          apiKey,
          includeNutrition: true
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching recipe details:', error.message);
    res.status(500).json({
      message: 'Error fetching recipe details',
      error: error.message
    });
  }
});

router.post('/favorites', async (req, res) => {
  try {
    const { recipeData } = req.body;

    const existingRecipe = await Recipe.findOne({ recipeId: recipeData.recipeId });

    if (existingRecipe) {
      existingRecipe.isFavorite = true;
      await existingRecipe.save();
      return res.json(existingRecipe);
    }

    const newRecipe = new Recipe({
      ...recipeData,
      isFavorite: true
    });

    await newRecipe.save();
    res.status(201).json(newRecipe);
  } catch (error) {
    console.error('Error saving favorite:', error.message);
    res.status(500).json({
      message: 'Error saving favorite',
      error: error.message
    });
  }
});

router.get('/favorites', async (req, res) => {
  try {
    const favorites = await Recipe.find({ isFavorite: true })
      .sort({ savedAt: -1 });
    res.json(favorites);
  } catch (error) {
    console.error('Error fetching favorites:', error.message);
    res.status(500).json({
      message: 'Error fetching favorites',
      error: error.message
    });
  }
});

router.delete('/favorites/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const recipe = await Recipe.findOne({ recipeId: id });

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    recipe.isFavorite = false;
    await recipe.save();

    res.json({ message: 'Recipe removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite:', error.message);
    res.status(500).json({
      message: 'Error removing favorite',
      error: error.message
    });
  }
});

router.get('/favorites/total-prep', async (req, res) => {
  try {
    const favorites = await Recipe.find({ isFavorite: true });

    const totalTime = favorites.reduce((sum, recipe) => {
      return sum + (recipe.readyInMinutes || 0);
    }, 0);

    const totalServings = favorites.reduce((sum, recipe) => {
      return sum + (recipe.servings || 0);
    }, 0);

    res.json({
      totalRecipes: favorites.length,
      totalPrepTime: totalTime,
      averagePrepTime: favorites.length > 0 ? Math.round(totalTime / favorites.length) : 0,
      totalServings,
      recipes: favorites.map(recipe => ({
        title: recipe.title,
        prepTime: recipe.readyInMinutes,
        servings: recipe.servings
      }))
    });
  } catch (error) {
    console.error('Error calculating total prep time:', error.message);
    res.status(500).json({
      message: 'Error calculating total prep time',
      error: error.message
    });
  }
});

export default router;
