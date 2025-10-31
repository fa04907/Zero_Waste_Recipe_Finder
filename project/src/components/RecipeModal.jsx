import { useState, useEffect } from 'react';
import { useRecipes } from '../context/RecipeContext';

const RecipeModal = ({ recipeId, onClose }) => {
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getRecipeDetails } = useRecipes();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const details = await getRecipeDetails(recipeId);
        setRecipeDetails(details);
      } catch (error) {
        console.error('Error fetching details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [recipeId]);

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-backdrop') {
      onClose();
    }
  };

  if (loading) {
    return (
      <div className="modal-backdrop" onClick={handleBackdropClick}>
        <div className="modal-content">
          <div className="loading">Loading recipe details...</div>
        </div>
      </div>
    );
  }

  if (!recipeDetails) {
    return null;
  }

  const calories = recipeDetails.nutrition?.nutrients?.find(n => n.name === 'Calories')?.amount || 'N/A';
  const protein = recipeDetails.nutrition?.nutrients?.find(n => n.name === 'Protein')?.amount || 'N/A';
  const fat = recipeDetails.nutrition?.nutrients?.find(n => n.name === 'Fat')?.amount || 'N/A';
  const carbs = recipeDetails.nutrition?.nutrients?.find(n => n.name === 'Carbohydrates')?.amount || 'N/A';

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>×</button>

        <div className="modal-header">
          <img src={recipeDetails.image} alt={recipeDetails.title} className="modal-image" />
          <h2>{recipeDetails.title}</h2>
        </div>

        <div className="modal-body">
          <div className="recipe-meta">
            <div className="meta-item">
              <span className="meta-icon">⏱️</span>
              <span>{recipeDetails.readyInMinutes || 'N/A'} minutes</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">🍽️</span>
              <span>{recipeDetails.servings || 'N/A'} servings</span>
            </div>
          </div>

          <div className="nutrition-info">
            <h3>Nutrition Information (per serving)</h3>
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span className="nutrition-label">Calories</span>
                <span className="nutrition-value">{calories}</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Protein</span>
                <span className="nutrition-value">{protein}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Fat</span>
                <span className="nutrition-value">{fat}g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">Carbs</span>
                <span className="nutrition-value">{carbs}g</span>
              </div>
            </div>
          </div>

          {recipeDetails.extendedIngredients && (
            <div className="ingredients-section">
              <h3>Ingredients</h3>
              <ul className="ingredients-detail-list">
                {recipeDetails.extendedIngredients.map((ing, index) => (
                  <li key={index}>{ing.original}</li>
                ))}
              </ul>
            </div>
          )}

          {recipeDetails.instructions && (
            <div className="instructions-section">
              <h3>Instructions</h3>
              <div
                className="instructions-text"
                dangerouslySetInnerHTML={{ __html: recipeDetails.instructions }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;
