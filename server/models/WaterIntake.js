const mongoose = require('mongoose');

const waterIntakeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  glasses: {
    type: Number,
    required: [true, 'Please add number of glasses']
  },
  date: {
    type: Date,
    default: Date.now // Store just the date part ideally, but we'll use date object
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('WaterIntake', waterIntakeSchema);
