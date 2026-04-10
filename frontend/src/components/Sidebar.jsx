import { Link, useLocation } from 'react-router-dom';
import { Activity, LayoutDashboard, Stethoscope, History, LogOut } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Predict', path: '/predict', icon: Stethoscope },
    { name: 'History', path: '/history', icon: History },
  ];

  return (
    <aside className="w-64 bg-dark-800 border-r border-slate-800 flex flex-col pt-6 pb-4 fixed h-full z-10 sm:relative transition-transform duration-300">
      <div className="flex items-center gap-3 px-6 mb-10">
        <div className="p-2 bg-primary-500/20 rounded-xl text-primary-500">
          <Activity size={24} />
        </div>
        <h1 className="text-xl border-l-[1px] border-slate-700 font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 pl-4">
          OncoSense AI
        </h1>
      </div>

      <nav className="flex-1 flex flex-col gap-2 px-4">
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition duration-200 ${
                isActive
                  ? 'bg-primary-500/10 text-primary-500 font-semibold shadow-inner'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <link.icon size={20} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-4 mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-xl transition duration-200 text-slate-400 hover:bg-red-500/10 hover:text-red-500">
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
