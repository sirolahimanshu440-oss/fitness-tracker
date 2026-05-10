import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'Mon', weight: 80.5, calories: 2400 },
  { day: 'Tue', weight: 80.2, calories: 2100 },
  { day: 'Wed', weight: 80.3, calories: 2300 },
  { day: 'Thu', weight: 79.8, calories: 1900 },
  { day: 'Fri', weight: 79.5, calories: 2200 },
  { day: 'Sat', weight: 79.6, calories: 2500 },
  { day: 'Sun', weight: 79.2, calories: 2000 },
];

const Analytics = () => {
  return (
    <div className="py-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Neural <span className="neon-text-blue">Analytics</span></h1>
        <p className="text-gray-400">Deep insights into your physiological data.</p>
      </div>

      <div className="glass-panel p-6 mb-8 h-96">
        <h2 className="text-xl font-bold mb-6">Weight Trajectory</h2>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d2ff" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#00d2ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="day" stroke="#ffffff50" />
            <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#ffffff50" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#0d0f1c', borderColor: '#ffffff20' }}
              itemStyle={{ color: '#00d2ff' }}
            />
            <Area type="monotone" dataKey="weight" stroke="#00d2ff" fillOpacity={1} fill="url(#colorWeight)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;
