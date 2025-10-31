import { createContext, useState, useContext } from 'react';
import axios from 'axios';

const RecipeContext = createContext();

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within RecipeProvider');
  }
  return context;
};

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/api/recipes';

  const searchRecipes = async (ingredients) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/search`, { ingredients });
      setRecipes(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error searching recipes');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRecipeDetails = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/details/${id}`);
      return response.data;
    } catch (err) {
      console.error('Error fetching recipe details:', err);
      throw err;
    }
  };

  const addToFavorites = async (recipeData) => {
    try {
      const response = await axios.post(`${API_URL}/favorites`, { recipeData });
      await fetchFavorites();
      return response.data;
    } catch (err) {
      console.error('Error adding to favorites:', err);
      throw err;
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await axios.get(`${API_URL}/favorites`);
      setFavorites(response.data);
    } catch (err) {
      console.error('Error fetching favorites:', err);
    }
  };

  const removeFromFavorites = async (recipeId) => {
    try {
      await axios.delete(`${API_URL}/favorites/${recipeId}`);
      await fetchFavorites();
    } catch (err) {
      console.error('Error removing from favorites:', err);
      throw err;
    }
  };

  const getTotalPrepTime = async () => {
    try {
      const response = await axios.get(`${API_URL}/favorites/total-prep`);
      return response.data;
    } catch (err) {
      console.error('Error getting total prep time:', err);
      throw err;
    }
  };

  const value = {
    recipes,
    favorites,
    loading,
    error,
    searchRecipes,
    getRecipeDetails,
    addToFavorites,
    fetchFavorites,
    removeFromFavorites,
    getTotalPrepTime
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};
