import { useState } from 'react';
import { RecipeProvider } from './context/RecipeContext';
import IngredientScanner from './components/IngredientScanner';
import RecipeList from './components/RecipeList';
import Favorites from './components/Favorites';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('search');

  return (
    <RecipeProvider>
      <div className="app">
        <header className="app-header">
          <h1>Zero-Waste Recipe Finder</h1>
          <p>Turn your leftover ingredients into delicious meals</p>
        </header>

        <nav className="app-nav">
          <button
            className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            🔍 Search Recipes
          </button>
          <button
            className={`nav-btn ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            ♡ My Favorites
          </button>
        </nav>

        <main className="app-main">
          {activeTab === 'search' ? (
            <>
              <IngredientScanner />
              <RecipeList />
            </>
          ) : (
            <Favorites />
          )}
        </main>

        <footer className="app-footer">
          <p>Powered by Spoonacular API • Reduce Food Waste</p>
        </footer>
      </div>
    </RecipeProvider>
  );
}

export default App;
