const Meal = require('../models/Meal');

// @desc    Get user meals
// @route   GET /api/meals
// @access  Private
const getMeals = async (req, res) => {
  try {
    const meals = await Meal.find({ userId: req.user._id }).sort({ timestamp: -1 });
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Add a meal
// @route   POST /api/meals
// @access  Private
const addMeal = async (req, res) => {
  const { mealType, foodName, calories, protein, carbs, fats } = req.body;

  try {
    const meal = new Meal({
      userId: req.user._id,
      mealType,
      foodName,
      calories,
      protein,
      carbs,
      fats
    });

    const createdMeal = await meal.save();
    res.status(201).json(createdMeal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a meal
// @route   DELETE /api/meals/:id
// @access  Private
const deleteMeal = async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (meal) {
      if (meal.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      await Meal.deleteOne({ _id: meal._id });
      res.json({ message: 'Meal removed' });
    } else {
      res.status(404).json({ message: 'Meal not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getMeals, addMeal, deleteMeal };
