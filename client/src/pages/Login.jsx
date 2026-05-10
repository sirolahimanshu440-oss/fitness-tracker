import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: implement actual auth
    console.log({ email, password });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Access <span className="neon-text-blue">Terminal</span>
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              className="input-neon" 
              placeholder="operator@pulseforge.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Password</label>
            <input 
              type="password" 
              className="input-neon" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="neon-button w-full mt-4">
            Initialize Session
          </button>
        </form>

        <p className="mt-6 text-center text-gray-400 text-sm">
          New operator? <Link to="/signup" className="text-neon-blue hover:text-white transition-colors">Create account</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
