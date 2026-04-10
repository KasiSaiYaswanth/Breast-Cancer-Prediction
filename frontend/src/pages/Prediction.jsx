import { useState } from 'react';
import axios from 'axios';
import { UploadCloud, CheckCircle2, AlertOctagon, Info, BrainCircuit } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const INITIAL_FORM = {
  radius1: 17.99, texture1: 10.38, perimeter1: 122.8, area1: 1001,
  smoothness1: 0.1184, compactness1: 0.2776, concavity1: 0.3001, concave_points1: 0.1471,
  symmetry1: 0.2419, fractal_dimension1: 0.07871, radius2: 1.095, texture2: 0.9053,
  perimeter2: 8.589, area2: 153.4, smoothness2: 0.006399, compactness2: 0.04904,
  concavity2: 0.05373, concave_points2: 0.01587, symmetry2: 0.03003, fractal_dimension2: 0.006193,
  radius3: 25.38, texture3: 17.33, perimeter3: 184.6, area3: 2019,
  smoothness3: 0.1622, compactness3: 0.6656, concavity3: 0.7119, concave_points3: 0.2654,
  symmetry3: 0.4601, fractal_dimension3: 0.1189
};

const Prediction = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Fast API is running on localhost:8000 by default (when started)
      const res = await axios.post('http://localhost:8000/api/predict/tabular', formData);
      setResult(res.data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const d = new FormData();
    d.append('file', file);
    try {
      const res = await axios.post('http://localhost:8000/api/upload/report', d);
      alert(res.data.message);
      if(res.data.extracted_features) {
         setFormData({...formData, ...res.data.extracted_features});
      }
    } catch (err) {
      console.error(err);
    }
  };

  const formatShap = (shapDict) => {
    if (!shapDict) return [];
    return Object.entries(shapDict).map(([key, val]) => ({
      feature: key,
      impact: val,
      fill: val > 0 ? '#ef4444' : '#10b981'
    }));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto mt-4 animate-in fade-in duration-500 pb-20">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Diagnostic Analysis</h1>
          <p className="text-slate-400">Input cell nucleus metrics or upload a biopsy report to predict outcomes.</p>
        </div>
        <div className="glass-panel p-3 flex gap-4">
           <label className="cursor-pointer primary-gradient text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition hover:shadow-lg hover:shadow-primary-500/20">
             <UploadCloud size={18} />
             Upload PDF OCR
             <input type="file" className="hidden" accept=".pdf" onChange={handleUpload} />
           </label>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-7 glass-panel p-6">
          <h2 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-4">Cell Features Input</h2>
          <form onSubmit={handlePredict} className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {Object.keys(formData).map((key) => (
              <div key={key} className="space-y-1">
                <label className="text-xs text-slate-400 capitalize">{key.replace('_', ' ')}</label>
                <input
                  type="number"
                  step="any"
                  value={formData[key]}
                  onChange={(e) => setFormData({ ...formData, [key]: parseFloat(e.target.value) })}
                  className="w-full bg-dark-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
                />
              </div>
            ))}
            <div className="col-span-full pt-4">
              <button disabled={loading} type="submit" className="w-full primary-gradient text-white rounded-xl py-4 font-bold text-lg flex justify-center items-center gap-2 hover:shadow-lg hover:shadow-primary-500/30 transition disabled:opacity-50">
                {loading ? 'Evaluating Model...' : 'Generate Prediction'} <BrainCircuit />
              </button>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          {result ? (
            <div className={`glass-panel p-6 relative overflow-hidden`}>
              <div className={`absolute top-0 left-0 w-full h-2 ${result.ensemble_prediction === 'Malignant' ? 'bg-red-500' : 'bg-green-500'}`} />
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                Prediction Status
              </h2>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-dark-900/50 border border-slate-700/50">
                   <div className="flex items-center gap-3">
                     {result.ensemble_prediction === 'Malignant' ? <AlertOctagon size={28} className="text-red-500" /> : <CheckCircle2 size={28} className="text-green-500"/>}
                     <span className="text-slate-300 font-medium text-lg">Result</span>
                   </div>
                   <span className={`text-2xl font-bold tracking-wide uppercase ${result.ensemble_prediction === 'Malignant' ? 'text-red-500' : 'text-green-500'}`}>
                     {result.ensemble_prediction}
                   </span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-dark-900/50 border border-slate-700/50">
                   <span className="text-slate-300 font-medium">Model Confidence</span>
                   <span className="text-xl font-bold text-primary-400">{result.confidence}%</span>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-dark-900/50 border border-slate-700/50">
                   <span className="text-slate-300 font-medium">Risk Level</span>
                   <span className="text-xl font-bold text-accent-warning uppercase">{result.risk_level}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-10 flex flex-col items-center justify-center text-center h-48">
              <Info className="text-slate-500 mb-4" size={40} />
              <p className="text-slate-400 text-lg">Submit features to see the model prediction</p>
            </div>
          )}

          {result && result.shap_values && (
             <div className="glass-panel p-6 flex-1 flex flex-col fade-in">
               <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">Explainable AI (SHAP)</h2>
               <p className="text-xs text-slate-400 mb-6">Top feature contributions pushing towards Malignant (Red) or Benign (Green).</p>
               
               <div className="flex-1 w-full min-h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={formatShap(result.shap_values)} layout="vertical" margin={{ top: 5, right: 30, left: 30, bottom: 5 }}>
                     <XAxis type="number" stroke="#94a3b8" />
                     <YAxis dataKey="feature" type="category" stroke="#94a3b8" width={80} tick={{fontSize: 12, fill: '#cbd5e1'}} />
                     <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                     <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                     </Bar>
                   </BarChart>
                 </ResponsiveContainer>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Prediction;
