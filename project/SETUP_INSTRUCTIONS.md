# Zero-Waste Recipe Finder - Setup Instructions

## Project Overview
A full-stack MERN application that helps home cooks reduce food waste by suggesting recipes based on available leftover ingredients. Features include ingredient scanning, recipe suggestions with nutrition information, favorites management with total preparation time display.

## Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Spoonacular API key
- VS Code (recommended)

---

## Step 1: Get Your API Keys

### Spoonacular API Key
1. Go to [https://spoonacular.com/food-api](https://spoonacular.com/food-api)
2. Sign up for a free account
3. Navigate to "My Console" or "Profile"
4. Copy your API key (Free tier: 150 requests/day)

### MongoDB Connection String
1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (Free M0 cluster is sufficient)
4. Click "Connect" on your cluster
5. Choose "Connect your application"
6. Copy the connection string (it looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)
7. Replace `<password>` with your actual password
8. Replace `dbname` with your preferred database name (e.g., `zero-waste-recipes`)

---

## Step 2: Configure Environment Variables

1. Open the `.env` file in the project root
2. Update the following values:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/zero-waste-recipes
SPOONACULAR_API_KEY=your_actual_spoonacular_api_key
PORT=5000
```

**Example:**
```env
MONGODB_URI=mongodb+srv://john:MyPass123@cluster0.abc123.mongodb.net/zero-waste-recipes
SPOONACULAR_API_KEY=a1b2c3d4e5f6g7h8i9j0
PORT=5000
```

---

## Step 3: Install Dependencies

Open terminal in VS Code and run:

```bash
npm install
```

This will install all required packages for both frontend and backend.

---

## Step 4: Set Up MongoDB Database

### Option A: Automatic Setup (Recommended)
The database collections will be created automatically when you run the application for the first time. The MongoDB schema includes:

- **Collection Name:** `recipes`
- **Indexes:** Text index on `title` field for full-text search

### Option B: Manual Setup via MongoDB Compass

If you prefer to set up the database manually:

1. **Install MongoDB Compass**
   - Download from [https://www.mongodb.com/try/download/compass](https://www.mongodb.com/try/download/compass)

2. **Connect to Your Database**
   - Open MongoDB Compass
   - Click "New Connection"
   - Paste your MongoDB connection string
   - Click "Connect"

3. **Create Database**
   - Click "Create Database"
   - Database name: `zero-waste-recipes` (or whatever you used in MONGODB_URI)
   - Collection name: `recipes`
   - Click "Create Database"

4. **Create Text Index (Important for Search)**
   - Navigate to the `recipes` collection
   - Click on "Indexes" tab
   - Click "Create Index"
   - In the fields box, enter:
     ```json
     { "title": "text" }
     ```
   - Click "Create Index"

### MongoDB Queries (For Reference)

Here are the MongoDB queries that the application uses:

#### Create Text Index (run in MongoDB Compass or Shell):
```javascript
db.recipes.createIndex({ "title": "text" })
```

#### Sample Recipe Document Structure:
```json
{
  "recipeId": 12345,
  "title": "Chicken Stir Fry",
  "image": "https://example.com/image.jpg",
  "usedIngredients": [
    {
      "name": "chicken",
      "amount": 2,
      "unit": "cups"
    }
  ],
  "missedIngredients": [
    {
      "name": "soy sauce",
      "amount": 2,
      "unit": "tablespoons"
    }
  ],
  "readyInMinutes": 30,
  "servings": 4,
  "instructions": "Step by step instructions...",
  "nutrition": {
    "calories": 350,
    "protein": "25g",
    "fat": "12g",
    "carbs": "35g"
  },
  "isFavorite": true,
  "savedAt": "2025-10-30T12:00:00.000Z"
}
```

#### Find All Favorites:
```javascript
db.recipes.find({ "isFavorite": true }).sort({ "savedAt": -1 })
```

#### Calculate Total Prep Time:
```javascript
db.recipes.aggregate([
  { $match: { isFavorite: true } },
  { $group: {
      _id: null,
      totalTime: { $sum: "$readyInMinutes" },
      totalRecipes: { $sum: 1 },
      totalServings: { $sum: "$servings" }
    }
  }
])
```

#### Find Recipe by ID:
```javascript
db.recipes.findOne({ "recipeId": 12345 })
```

#### Remove from Favorites:
```javascript
db.recipes.updateOne(
  { "recipeId": 12345 },
  { $set: { "isFavorite": false } }
)
```

---

## Step 5: Run the Application

You need to run both the backend server and frontend development server in **separate terminal windows**.

### Terminal 1 - Backend Server:
```bash
node server/server.js
```

You should see:
```
Server is running on port 5000
MongoDB Connected: cluster0.abc123.mongodb.net
```

### Terminal 2 - Frontend Development Server:
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## Step 6: Access the Application

1. Open your browser
2. Go to: `http://localhost:5173/`
3. You should see the Zero-Waste Recipe Finder homepage

---

## How to Use the Application

### Search for Recipes:
1. Enter ingredients you have (e.g., "chicken", "tomatoes", "rice")
2. Click "Add" after each ingredient
3. Click "Find Recipes" to search
4. View recipe suggestions with ingredient matches

### View Recipe Details:
1. Click on any recipe card
2. View full details including:
   - Preparation time and servings
   - Nutrition information
   - Complete ingredient list
   - Step-by-step instructions

### Save Favorites:
1. Click "♡ Save" button on any recipe
2. Switch to "My Favorites" tab to view saved recipes

### View Total Preparation Time:
1. Go to "My Favorites" tab
2. Click "📊 View Total Prep Time" button
3. See summary with:
   - Total number of favorite recipes
   - Combined preparation time
   - Average time per recipe
   - Total servings
   - Individual recipe breakdown

---

## Troubleshooting

### Backend won't start:
- ✓ Check if MongoDB connection string is correct in `.env`
- ✓ Verify your IP address is whitelisted in MongoDB Atlas
- ✓ Ensure port 5000 is not already in use

### Frontend shows errors:
- ✓ Make sure backend is running on port 5000
- ✓ Check browser console for specific errors
- ✓ Verify all dependencies are installed

### No recipes found:
- ✓ Check if Spoonacular API key is valid in `.env`
- ✓ Verify you haven't exceeded API rate limits (150 requests/day on free tier)
- ✓ Try different ingredient combinations

### MongoDB Connection Issues:
- ✓ Verify connection string format is correct
- ✓ Check if database user password contains special characters (must be URL encoded)
- ✓ Ensure Network Access is set to allow connections from your IP in MongoDB Atlas

---

## Project Structure

```
project/
├── server/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   └── Recipe.js          # Recipe schema
│   ├── routes/
│   │   └── recipeRoutes.js    # API endpoints
│   └── server.js              # Express server
├── src/
│   ├── components/
│   │   ├── Favorites.jsx      # Favorites with prep time
│   │   ├── IngredientScanner.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── RecipeList.jsx
│   │   └── RecipeModal.jsx
│   ├── context/
│   │   └── RecipeContext.jsx  # React Context API
│   ├── App.jsx                # Main app component
│   ├── App.css                # Styles
│   └── main.jsx               # Entry point
├── .env                       # Environment variables
├── package.json
└── SETUP_INSTRUCTIONS.md      # This file
```

---

## API Endpoints

### Search Recipes
- **POST** `/api/recipes/search`
- Body: `{ "ingredients": ["chicken", "rice"] }`

### Get Recipe Details
- **GET** `/api/recipes/details/:id`

### Add to Favorites
- **POST** `/api/recipes/favorites`
- Body: `{ "recipeData": {...} }`

### Get All Favorites
- **GET** `/api/recipes/favorites`

### Remove from Favorites
- **DELETE** `/api/recipes/favorites/:id`

### Get Total Prep Time
- **GET** `/api/recipes/favorites/total-prep`

---

## Features

✅ Ingredient scanner with tag-based input
✅ Recipe search using Spoonacular API
✅ Recipe cards showing ingredient matches
✅ Detailed recipe modal with nutrition info
✅ Save favorite recipes to MongoDB
✅ **Total preparation time calculator for favorites**
✅ Full-text search on saved recipes
✅ Responsive design for mobile and desktop
✅ React Context API for state management

---

## Technologies Used

- **Frontend:** React, Vite, Axios
- **Backend:** Express.js, Node.js
- **Database:** MongoDB with Mongoose
- **API:** Spoonacular Recipe API
- **State Management:** React Context API
- **Styling:** Custom CSS with responsive design

---

## Support

For issues or questions:
1. Check MongoDB connection in Compass
2. Verify API keys are correctly set
3. Check browser console for errors
4. Ensure both servers are running

---

## License

This project is for educational purposes.
