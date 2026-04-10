import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Layers, Activity } from 'lucide-react';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch mock history
    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchHistory();
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-10">
        <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Patient History</h1>
        <p className="text-slate-400">Review past predictions, confidence levels, and risk parameters.</p>
      </header>

      {loading ? (
        <div className="flex justify-center p-20"><Activity className="animate-spin text-primary-500" size={40} /></div>
      ) : (
        <div className="glass-panel overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-900/80 border-b border-slate-700">
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">ID</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Date</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Diagnosis</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Confidence</th>
                <th className="py-4 px-6 text-sm font-semibold text-slate-300">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {history.map((item, i) => (
                <tr key={i} className="hover:bg-slate-800/30 transition">
                  <td className="py-4 px-6 text-slate-400 font-mono">#{item.id}</td>
                  <td className="py-4 px-6 text-slate-300 flex items-center gap-2"><Calendar size={16} className="text-primary-500"/> {item.date}</td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.result === 'Malignant' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'}`}>
                      {item.result}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-300 flex items-center gap-2"><Layers size={16} className="text-slate-500" /> {item.confidence}%</td>
                  <td className="py-4 px-6 text-slate-400">{item.risk_level}</td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr className="text-center"><td colSpan="5" className="py-10 text-slate-500">No records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default History;
