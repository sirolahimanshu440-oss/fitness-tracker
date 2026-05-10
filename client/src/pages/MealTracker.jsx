import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch } from 'react-icons/fi';

const MealTracker = () => {
  const [meals, setMeals] = useState([
    { id: 1, type: 'Breakfast', name: 'Oatmeal & Whey', calories: 450, protein: 35, time: '08:30 AM' },
    { id: 2, type: 'Lunch', name: 'Chicken Rice Bowl', calories: 650, protein: 45, time: '01:15 PM' },
  ]);

  return (
    <div className="py-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Nutrition <span className="neon-text-green">Log</span></h1>
          <p className="text-gray-400">Track your fuel consumption.</p>
        </div>
        <button className="neon-button flex items-center gap-2">
          <FiPlus /> Log Meal
        </button>
      </div>

      <div className="glass-panel p-6 mb-8">
        <div className="relative">
          <FiSearch className="absolute left-4 top-3.5 text-gray-400 text-lg" />
          <input 
            type="text" 
            placeholder="Search food database..." 
            className="input-neon pl-12"
          />
        </div>
      </div>

      <div className="space-y-4">
        {meals.map((meal) => (
          <motion.div 
            key={meal.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-5 flex justify-between items-center hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-900/30 flex items-center justify-center border border-green-500/30">
                <span className="text-neon-green font-bold text-xl">{meal.type[0]}</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">{meal.name}</h3>
                <p className="text-sm text-gray-400">{meal.type} • {meal.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-xl">{meal.calories} <span className="text-sm text-gray-400 font-normal">kcal</span></p>
              <p className="text-sm text-neon-blue">{meal.protein}g Protein</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MealTracker;
