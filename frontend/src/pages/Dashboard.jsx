import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Target, Users, AlertTriangle, ShieldCheck } from 'lucide-react';

const Dashboard = () => {
  // Mock performance data based on the backend ML outputs
  const modelPerformance = [
    { name: 'Logistic Reg', accuracy: 96.5, precision: 95.8, recall: 97.2 },
    { name: 'Random Forest', accuracy: 97.8, precision: 98.1, recall: 96.5 },
    { name: 'SVM', accuracy: 95.9, precision: 94.2, recall: 96.8 },
    { name: 'KNN', accuracy: 93.2, precision: 92.5, recall: 94.1 },
    { name: 'Ensemble', accuracy: 98.5, precision: 98.9, recall: 98.2 },
  ];

  const trendData = [
    { month: 'Jan', benign: 45, malignant: 12 },
    { month: 'Feb', benign: 52, malignant: 15 },
    { month: 'Mar', benign: 38, malignant: 9 },
    { month: 'Apr', benign: 65, malignant: 18 },
    { month: 'May', benign: 48, malignant: 11 },
  ];

  const stats = [
    { label: 'Total Scans', value: '1,248', icon: Users, color: 'text-primary-500', bg: 'bg-primary-500/20' },
    { label: 'High Risk Detected', value: '184', icon: AlertTriangle, color: 'text-accent-warning', bg: 'bg-accent-warning/20' },
    { label: 'Benign Cases', value: '1,064', icon: ShieldCheck, color: 'text-accent-benign', bg: 'bg-accent-benign/20' },
    { label: 'Overall Accuracy', value: '98.5%', icon: Target, color: 'text-primary-500', bg: 'bg-primary-500/20' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto mt-4 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">System Overview</h1>
        <p className="text-slate-400">Monitoring real-time AI predictions and model confidence across the platform.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel p-6 hover:-translate-y-1 transition duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={stat.color} size={24} />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <h2 className="text-3xl font-bold text-white">{stat.value}</h2>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="glass-panel p-6 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6">Model Performance Benchmark</h3>
          <div className="h-80 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelPerformance} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                <YAxis stroke="#94a3b8" domain={[90, 100]} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} 
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="accuracy" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Accuracy %" />
                <Bar dataKey="precision" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Precision %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="glass-panel p-6 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6">Prediction Trends (Monthly)</h3>
          <div className="h-80 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} 
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Line type="monotone" dataKey="benign" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981'}} name="Benign Cases" />
                <Line type="monotone" dataKey="malignant" stroke="#ef4444" strokeWidth={3} dot={{r: 4, fill: '#ef4444'}} name="Malignant Cases" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
