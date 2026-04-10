import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Prediction from './pages/Prediction';
import History from './pages/History';
import Login from './pages/Login';

function App() {
  // Simple auth check mock
  const isAuthenticated = true; // In real app, check localStorage token

  return (
    <Router>
      <div className="flex h-screen bg-dark-900 text-slate-200 overflow-hidden">
        {isAuthenticated && <Sidebar />}
        <main className="flex-1 overflow-y-auto w-full relative">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route 
              path="/" 
              element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/predict" 
              element={isAuthenticated ? <Prediction /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/history" 
              element={isAuthenticated ? <History /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
