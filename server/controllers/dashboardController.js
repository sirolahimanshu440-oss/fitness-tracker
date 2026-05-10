const Meal = require('../models/Meal');
const Workout = require('../models/Workout');
const User = require('../models/User');

// @desc    Get dashboard summary for today
// @route   GET /api/dashboard
// @access  Private
const getDashboardSummary = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const user = await User.findById(req.user._id);

    // Get today's meals
    const meals = await Meal.find({
      userId: req.user._id,
      timestamp: { $gte: today, $lte: endOfDay }
    });

    // Get today's workouts
    const workouts = await Workout.find({
      userId: req.user._id,
      timestamp: { $gte: today, $lte: endOfDay }
    });

    let caloriesConsumed = 0;
    let protein = 0;
    let carbs = 0;
    let fats = 0;

    meals.forEach(meal => {
      caloriesConsumed += meal.calories;
      protein += meal.protein;
      carbs += meal.carbs;
      fats += meal.fats;
    });

    let caloriesBurned = 0;
    workouts.forEach(workout => {
      caloriesBurned += workout.caloriesBurned;
    });

    // basic target calculation if not explicitly set
    let caloriesTarget = user.caloriesTarget || 2000;
    
    // basic BMR for user using Mifflin-St Jeor if we have data
    if (user.weight && user.height && user.age && user.gender) {
      let bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age;
      bmr += user.gender === 'Male' ? 5 : -161;
      
      const activityMultipliers = {
        'Sedentary': 1.2,
        'Lightly Active': 1.375,
        'Moderately Active': 1.55,
        'Very Active': 1.725,
        'Super Active': 1.9
      };
      
      let tdee = bmr * (activityMultipliers[user.activityLevel] || 1.2);
      
      if (user.goal === 'Lose Weight') caloriesTarget = Math.round(tdee - 500);
      else if (user.goal === 'Gain Muscle') caloriesTarget = Math.round(tdee + 300);
      else caloriesTarget = Math.round(tdee);
    }

    const remainingCalories = caloriesTarget - caloriesConsumed + caloriesBurned;

    res.json({
      caloriesTarget,
      caloriesConsumed,
      caloriesBurned,
      remainingCalories,
      macros: {
        protein,
        carbs,
        fats
      },
      meals,
      workouts
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { getDashboardSummary };
