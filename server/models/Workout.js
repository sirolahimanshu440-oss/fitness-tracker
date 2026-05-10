const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  workoutName: {
    type: String,
    required: [true, 'Please add a workout name']
  },
  caloriesBurned: {
    type: Number,
    required: [true, 'Please add estimated calories burned']
  },
  duration: {
    type: Number, // in minutes
    required: [true, 'Please add duration in minutes']
  },
  category: {
    type: String,
    enum: ['Cardio', 'Strength', 'Yoga', 'Running', 'Other'],
    required: [true, 'Please select a category']
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Workout', workoutSchema);
