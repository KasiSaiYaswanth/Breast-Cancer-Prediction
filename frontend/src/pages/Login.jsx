import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('doctor');
  const [password, setPassword] = useState('password');
  const navigate = useNavigate();

  const handleAuth = (e, type) => {
    e.preventDefault();
    // Quick mock validation
    if(username && password) {
      // Typically store JWT here
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-dark-900 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-dark-800 via-dark-900 to-black w-full absolute top-0 left-0 z-50">
      <div className="glass-panel p-10 max-w-md w-full animate-in fade-in duration-500 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary-500/20 blur-3xl rounded-full mix-blend-screen opacity-50"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full mix-blend-screen opacity-50"></div>

        <h2 className="text-3xl font-extrabold text-white text-center mb-6 z-10 relative">OncoSense Login</h2>
        <form className="space-y-4 relative z-10">
          <div>
            <label className="text-sm text-slate-400 font-medium">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full bg-dark-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition" 
            />
          </div>
          <div>
            <label className="text-sm text-slate-400 font-medium">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full bg-dark-800/80 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-primary-500 outline-none transition" 
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={(e) => handleAuth(e, 'login')}
              className="flex-1 primary-gradient text-white py-3 rounded-lg font-bold shadow-lg hover:shadow-primary-500/30 transition">
              Log In
            </button>
            <button 
              onClick={(e) => handleAuth(e, 'signup')}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 py-3 rounded-lg font-bold transition">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
