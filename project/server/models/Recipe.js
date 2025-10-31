import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  recipeId: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  image: {
    type: String
  },
  usedIngredients: [{
    name: String,
    amount: Number,
    unit: String
  }],
  missedIngredients: [{
    name: String,
    amount: Number,
    unit: String
  }],
  readyInMinutes: {
    type: Number
  },
  servings: {
    type: Number
  },
  instructions: {
    type: String
  },
  nutrition: {
    calories: Number,
    protein: String,
    fat: String,
    carbs: String
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  savedAt: {
    type: Date,
    default: Date.now
  }
});

recipeSchema.index({ title: 'text' });

export default mongoose.model('Recipe', recipeSchema);
