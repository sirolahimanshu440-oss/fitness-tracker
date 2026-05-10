import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 glass-panel border-b-0 rounded-none rounded-b-2xl py-4 px-6 flex justify-between items-center">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center">
          <span className="font-bold text-white text-lg">P</span>
        </div>
        <span className="font-bold text-xl tracking-wider text-white">
          Pulse<span className="neon-text-blue">Forge</span>
        </span>
      </Link>
      
      <div className="hidden md:flex items-center gap-6">
        <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">Dashboard</Link>
        <Link to="/meals" className="text-gray-300 hover:text-white transition-colors">Meals</Link>
        <Link to="/workouts" className="text-gray-300 hover:text-white transition-colors">Workouts</Link>
        <Link to="/analytics" className="text-gray-300 hover:text-white transition-colors">Analytics</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/login" className="text-gray-300 hover:text-white transition-colors font-medium">Log in</Link>
        <Link to="/signup">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="neon-button py-2 px-4 text-sm"
          >
            Get Started
          </motion.button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
