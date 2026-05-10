import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiDroplet, FiTarget } from 'react-icons/fi';
import { FaFire } from 'react-icons/fa';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const Dashboard = () => {
  // Mock data for dashboard
  const data = {
    caloriesTarget: 2400,
    caloriesConsumed: 1850,
    caloriesBurned: 450,
    macros: {
      protein: 120,
      carbs: 200,
      fats: 60
    }
  };

  const remaining = data.caloriesTarget - data.caloriesConsumed + data.caloriesBurned;
  
  const macroData = [
    { name: 'Protein', value: data.macros.protein, color: '#00d2ff' },
    { name: 'Carbs', value: data.macros.carbs, color: '#b300ff' },
    { name: 'Fats', value: data.macros.fats, color: '#00ff66' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="py-6"
    >
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Commander's <span className="neon-text-blue">Dashboard</span></h1>
          <p className="text-gray-400">System status and biometrics online.</p>
        </div>
        <div className="hidden sm:block text-right">
          <p className="text-sm text-gray-400">Current Streak</p>
          <p className="text-2xl font-bold text-neon-pink flex items-center gap-2 justify-end">
            12 Days <FaFire />
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Target" value={data.caloriesTarget} unit="kcal" icon={<FiTarget className="text-white" />} color="bg-gray-700" />
        <StatCard title="Consumed" value={data.caloriesConsumed} unit="kcal" icon={<FiActivity className="text-neon-blue" />} color="bg-blue-900/40 border-blue-500/30" />
        <StatCard title="Burned" value={data.caloriesBurned} unit="kcal" icon={<FaFire className="text-neon-pink" />} color="bg-pink-900/40 border-pink-500/30" />
        <StatCard title="Remaining" value={remaining} unit="kcal" icon={<FiTarget className="text-neon-green" />} color="bg-green-900/40 border-green-500/30" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div variants={itemVariants} className="glass-panel p-6 lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">Daily Progression</h2>
          {/* Mock Progress Bars */}
          <div className="space-y-6">
            <ProgressBar label="Calories" current={data.caloriesConsumed} max={data.caloriesTarget} color="bg-neon-blue" />
            <ProgressBar label="Protein" current={data.macros.protein} max={160} color="bg-neon-blue" />
            <ProgressBar label="Carbs" current={data.macros.carbs} max={250} color="bg-neon-purple" />
            <ProgressBar label="Fats" current={data.macros.fats} max={80} color="bg-neon-green" />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-panel p-6 flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold mb-4 w-full text-left">Macro Distribution</h2>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d0f1c', borderColor: '#ffffff20', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-4 w-full justify-center">
            {macroData.map(m => (
              <div key={m.name} className="flex items-center gap-1 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }}></div>
                <span className="text-gray-300">{m.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* AI Assistant Mock */}
      <motion.div variants={itemVariants} className="mt-8 glass-panel p-6 border-l-4 border-l-neon-purple">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center flex-shrink-0">
            <FiCpu className="text-neon-purple text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1 text-neon-purple">Aura AI Insights</h3>
            <p className="text-gray-300">
              "Commander, your protein intake is trailing slightly. I recommend a 40g whey isolate shake post-workout to optimize muscle synthesis. Also, considering yesterday's lower sleep score, a lighter cardio session might be optimal today."
            </p>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
};

const StatCard = ({ title, value, unit, icon, color }) => (
  <motion.div 
    variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}
    className={`glass-panel p-5 border ${color} flex items-center gap-4`}
  >
    <div className="w-12 h-12 rounded-xl bg-cyber-dark/80 flex items-center justify-center text-xl shadow-inner border border-white/5">
      {icon}
    </div>
    <div>
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-white flex items-baseline gap-1">
        {value} <span className="text-xs text-gray-500">{unit}</span>
      </p>
    </div>
  </motion.div>
);

const ProgressBar = ({ label, current, max, color }) => {
  const percentage = Math.min((current / max) * 100, 100);
  
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300 font-medium">{label}</span>
        <span className="text-gray-400">{current} / {max}</span>
      </div>
      <div className="h-2 w-full bg-cyber-dark rounded-full overflow-hidden border border-white/5">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${color} relative`}
        >
          <div className="absolute top-0 right-0 bottom-0 left-0 bg-white/20" style={{ animation: 'shimmer 2s infinite' }}></div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
