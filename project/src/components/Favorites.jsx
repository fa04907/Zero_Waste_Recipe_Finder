import { useState, useEffect } from 'react';
import { useRecipes } from '../context/RecipeContext';

const Favorites = () => {
  const { favorites, fetchFavorites, removeFromFavorites, getTotalPrepTime } = useRecipes();
  const [prepTimeData, setPrepTimeData] = useState(null);
  const [showPrepTime, setShowPrepTime] = useState(false);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (recipeId) => {
    if (window.confirm('Remove this recipe from favorites?')) {
      await removeFromFavorites(recipeId);
    }
  };

  const handleShowPrepTime = async () => {
    try {
      const data = await getTotalPrepTime();
      setPrepTimeData(data);
      setShowPrepTime(true);
    } catch (error) {
      console.error('Error fetching prep time:', error);
    }
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  if (favorites.length === 0) {
    return (
      <div className="favorites-container">
        <h2>Your Favorite Recipes</h2>
        <div className="empty-state">
          <p>No favorites yet. Start saving recipes you love!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <div className="favorites-header">
        <h2>Your Favorite Recipes ({favorites.length})</h2>
        <button onClick={handleShowPrepTime} className="btn-prep-time">
          📊 View Total Prep Time
        </button>
      </div>

      {showPrepTime && prepTimeData && (
        <div className="prep-time-summary">
          <button
            className="close-summary"
            onClick={() => setShowPrepTime(false)}
          >
            ×
          </button>
          <h3>Preparation Time Summary</h3>
          <div className="prep-stats">
            <div className="stat-card">
              <span className="stat-label">Total Recipes</span>
              <span className="stat-value">{prepTimeData.totalRecipes}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Prep Time</span>
              <span className="stat-value">{formatTime(prepTimeData.totalPrepTime)}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Average Time</span>
              <span className="stat-value">{formatTime(prepTimeData.averagePrepTime)}</span>
            </div>
            <div className="stat-card">
              <span className="stat-label">Total Servings</span>
              <span className="stat-value">{prepTimeData.totalServings}</span>
            </div>
          </div>

          <div className="recipe-breakdown">
            <h4>Recipe Breakdown:</h4>
            <ul className="breakdown-list">
              {prepTimeData.recipes.map((recipe, index) => (
                <li key={index}>
                  <span className="recipe-name">{recipe.title}</span>
                  <span className="recipe-details">
                    {formatTime(recipe.prepTime)} • {recipe.servings} servings
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="favorites-grid">
        {favorites.map((recipe) => (
          <div key={recipe._id} className="favorite-card">
            <img src={recipe.image} alt={recipe.title} className="favorite-image" />
            <div className="favorite-content">
              <h3>{recipe.title}</h3>
              <div className="favorite-meta">
                <span>⏱️ {recipe.readyInMinutes || 'N/A'} min</span>
                <span>🍽️ {recipe.servings || 'N/A'} servings</span>
              </div>
              {recipe.nutrition && (
                <div className="favorite-nutrition">
                  <span>{recipe.nutrition.calories || 0} cal</span>
                  <span>P: {recipe.nutrition.protein}g</span>
                  <span>C: {recipe.nutrition.carbs}g</span>
                  <span>F: {recipe.nutrition.fat}g</span>
                </div>
              )}
              <button
                onClick={() => handleRemove(recipe.recipeId)}
                className="btn-remove"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
