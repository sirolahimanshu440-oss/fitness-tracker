import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    goal: 'Maintain'
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: implement actual auth
    console.log(formData);
    navigate('/dashboard');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center py-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 w-full max-w-md border-t-2 border-t-neon-purple"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Register <span className="neon-text-purple">Entity</span>
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Designation (Name)</label>
            <input 
              type="text" 
              name="name"
              className="input-neon" 
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Comm Link (Email)</label>
            <input 
              type="email" 
              name="email"
              className="input-neon" 
              placeholder="operator@pulseforge.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Security Key (Password)</label>
            <input 
              type="password" 
              name="password"
              className="input-neon" 
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Primary Objective</label>
            <select 
              name="goal" 
              className="input-neon bg-[#0d0f1c]"
              value={formData.goal}
              onChange={handleChange}
            >
              <option value="Lose Weight">Fat Reduction</option>
              <option value="Maintain">Maintenance</option>
              <option value="Gain Muscle">Hypertrophy (Muscle Gain)</option>
            </select>
          </div>
          
          <button type="submit" className="neon-button w-full mt-4" style={{ background: 'linear-gradient(90deg, var(--color-neon-purple), var(--color-neon-pink))' }}>
            Generate Profile
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          Existing operator? <Link to="/login" className="text-neon-purple hover:text-white transition-colors">Log in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
