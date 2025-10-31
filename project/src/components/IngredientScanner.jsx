import { useState } from 'react';
import { useRecipes } from '../context/RecipeContext';

const IngredientScanner = () => {
  const [ingredientInput, setIngredientInput] = useState('');
  const [ingredients, setIngredients] = useState([]);
  const { searchRecipes, loading } = useRecipes();

  const handleAddIngredient = (e) => {
    e.preventDefault();
    if (ingredientInput.trim()) {
      setIngredients([...ingredients, ingredientInput.trim()]);
      setIngredientInput('');
    }
  };

  const handleRemoveIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleSearch = () => {
    if (ingredients.length > 0) {
      searchRecipes(ingredients);
    }
  };

  const handleClear = () => {
    setIngredients([]);
  };

  return (
    <div className="ingredient-scanner">
      <h2>What ingredients do you have?</h2>
      <form onSubmit={handleAddIngredient} className="ingredient-form">
        <input
          type="text"
          value={ingredientInput}
          onChange={(e) => setIngredientInput(e.target.value)}
          placeholder="Enter an ingredient (e.g., chicken, tomatoes)"
          className="ingredient-input"
        />
        <button type="submit" className="btn-add">
          Add
        </button>
      </form>

      {ingredients.length > 0 && (
        <div className="ingredients-list">
          <h3>Your Ingredients:</h3>
          <div className="ingredient-tags">
            {ingredients.map((ingredient, index) => (
              <span key={index} className="ingredient-tag">
                {ingredient}
                <button
                  onClick={() => handleRemoveIngredient(index)}
                  className="remove-tag"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="action-buttons">
            <button
              onClick={handleSearch}
              disabled={loading}
              className="btn-search"
            >
              {loading ? 'Searching...' : 'Find Recipes'}
            </button>
            <button onClick={handleClear} className="btn-clear">
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientScanner;
