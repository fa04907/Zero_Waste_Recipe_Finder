import { useState } from 'react';
import { useRecipes } from '../context/RecipeContext';
import RecipeModal from './RecipeModal';

const RecipeCard = ({ recipe }) => {
  const [showModal, setShowModal] = useState(false);
  const { addToFavorites, getRecipeDetails } = useRecipes();
  const [isSaving, setIsSaving] = useState(false);

  const handleAddToFavorites = async (e) => {
    e.stopPropagation();
    setIsSaving(true);
    try {
      const details = await getRecipeDetails(recipe.id);

      const recipeData = {
        recipeId: recipe.id,
        title: recipe.title,
        image: recipe.image,
        usedIngredients: recipe.usedIngredients?.map(ing => ({
          name: ing.name,
          amount: ing.amount,
          unit: ing.unit
        })) || [],
        missedIngredients: recipe.missedIngredients?.map(ing => ({
          name: ing.name,
          amount: ing.amount,
          unit: ing.unit
        })) || [],
        readyInMinutes: details.readyInMinutes,
        servings: details.servings,
        instructions: details.instructions,
        nutrition: {
          calories: details.nutrition?.nutrients?.find(n => n.name === 'Calories')?.amount || 0,
          protein: details.nutrition?.nutrients?.find(n => n.name === 'Protein')?.amount || '0g',
          fat: details.nutrition?.nutrients?.find(n => n.name === 'Fat')?.amount || '0g',
          carbs: details.nutrition?.nutrients?.find(n => n.name === 'Carbohydrates')?.amount || '0g'
        }
      };

      await addToFavorites(recipeData);
      alert('Recipe added to favorites!');
    } catch (error) {
      console.error('Error adding to favorites:', error);
      alert('Failed to add to favorites');
    } finally {
      setIsSaving(false);
    }
  };

  const usedCount = recipe.usedIngredientCount || recipe.usedIngredients?.length || 0;
  const missedCount = recipe.missedIngredientCount || recipe.missedIngredients?.length || 0;

  return (
    <>
      <div className="recipe-card" onClick={() => setShowModal(true)}>
        <div className="recipe-image-container">
          <img src={recipe.image} alt={recipe.title} className="recipe-image" />
          <div className="ingredient-badges">
            <span className="badge badge-success">✓ {usedCount} Used</span>
            <span className="badge badge-warning">✗ {missedCount} Missing</span>
          </div>
        </div>
        <div className="recipe-content">
          <h3 className="recipe-title">{recipe.title}</h3>
          <button
            onClick={handleAddToFavorites}
            disabled={isSaving}
            className="btn-favorite"
          >
            {isSaving ? '...' : '♡ Save'}
          </button>
        </div>
      </div>

      {showModal && (
        <RecipeModal
          recipeId={recipe.id}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  );
};

export default RecipeCard;
