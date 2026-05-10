import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiActivity, FiTrendingUp, FiCpu } from 'react-icons/fi';

const Landing = () => {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
          Forge Your Perfect <br />
          <span className="neon-text-purple">Future Self</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          The ultimate cyberpunk fitness tracking platform. AI-powered insights, real-time analytics, and hyper-personalized macro management.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neon-button text-lg px-8 py-4 w-full sm:w-auto"
            >
              Start Free Trial
            </motion.button>
          </Link>
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-panel text-white font-semibold text-lg px-8 py-4 w-full sm:w-auto hover:bg-white/5 transition-colors"
            >
              Sign In
            </motion.button>
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 max-w-5xl">
        <FeatureCard 
          icon={<FiActivity className="text-3xl text-neon-blue" />}
          title="Real-Time Tracking"
          desc="Log meals and workouts instantly with our ultra-fast glassmorphic interface."
        />
        <FeatureCard 
          icon={<FiCpu className="text-3xl text-neon-purple" />}
          title="AI Recommendations"
          desc="Neural-net generated meal plans and workout splits tailored to your specific biometrics."
        />
        <FeatureCard 
          icon={<FiTrendingUp className="text-3xl text-neon-pink" />}
          title="Deep Analytics"
          desc="Visualize your progress with stunning interactive charts and predictive modeling."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-panel p-6 text-left border-t border-t-white/20"
  >
    <div className="bg-cyber-dark/50 w-14 h-14 rounded-lg flex items-center justify-center mb-4 border border-white/10">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{desc}</p>
  </motion.div>
);

export default Landing;
