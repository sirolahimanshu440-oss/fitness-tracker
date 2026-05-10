import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiActivity } from 'react-icons/fi';

const WorkoutTracker = () => {
  const [workouts, setWorkouts] = useState([
    { id: 1, name: 'Cyber Strength Protocol', category: 'Strength', duration: 45, caloriesBurned: 320, date: 'Today' },
  ]);

  return (
    <div className="py-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Activity <span className="neon-text-pink">Log</span></h1>
          <p className="text-gray-400">Record energy expenditure.</p>
        </div>
        <button className="neon-button flex items-center gap-2" style={{ background: 'linear-gradient(90deg, var(--color-neon-pink), var(--color-neon-purple))' }}>
          <FiPlus /> Log Workout
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {['Strength', 'Cardio', 'Yoga', 'Running'].map(cat => (
          <div key={cat} className="glass-panel p-4 text-center cursor-pointer hover:border-neon-pink/50 transition-colors">
            <span className="font-semibold text-gray-300">{cat}</span>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {workouts.map((workout) => (
          <motion.div 
            key={workout.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-5 flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-pink-900/30 flex items-center justify-center border border-pink-500/30">
                <FiActivity className="text-neon-pink text-xl" />
              </div>
              <div>
                <h3 className="font-bold text-lg">{workout.name}</h3>
                <p className="text-sm text-gray-400">{workout.category} • {workout.duration} min</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-xl text-neon-pink">{workout.caloriesBurned} <span className="text-sm text-gray-400 font-normal">kcal</span></p>
              <p className="text-sm text-gray-500">{workout.date}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutTracker;
