import { useRecipes } from '../context/RecipeContext';
import RecipeCard from './RecipeCard';

const RecipeList = () => {
  const { recipes, loading, error } = useRecipes();

  if (loading) {
    return <div className="loading">Searching for recipes...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <h3>No recipes found yet</h3>
        <p>Add ingredients above to find delicious recipes!</p>
      </div>
    );
  }

  return (
    <div className="recipe-list-container">
      <h2>Found {recipes.length} Recipe{recipes.length !== 1 ? 's' : ''}</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default RecipeList;
