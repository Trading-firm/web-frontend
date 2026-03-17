import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navItems = [
    { path: '/', icon: 'dashboard', label: 'Dashboard', description: 'Overview & Stats' },
    { path: '/trades', icon: 'trading', label: 'Trades', description: 'Positions & History' },
    { path: '/signals', icon: 'signals', label: 'Signals', description: 'Trading Signals' },
    { path: '/logs', icon: 'logs', label: 'System Logs', description: 'Activity Logs' },
  ];

  const getIcon = (iconName) => {
    const icons = {
      dashboard: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      trading: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      signals: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      logs: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    };
    return icons[iconName] || null;
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full w-72 bg-slate-900 border-r border-slate-800/50
        transform transition-transform duration-300 ease-in-out shadow-2xl shadow-black/20
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 border-b border-slate-800/50 bg-gradient-to-r from-slate-900 to-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">TradeBot</span>
              <p className="text-xs text-slate-500 -mt-0.5">Admin Panel</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                group flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200
                ${isActive 
                  ? 'bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 text-emerald-400 border border-emerald-500/20' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white border border-transparent hover:border-slate-700/50'}
              `}
            >
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200
                ${false /* isActive check - will be set by NavLink */
                  ? 'bg-emerald-500/20 text-emerald-400' 
                  : 'bg-slate-800/50 text-slate-500 group-hover:bg-slate-700/50 group-hover:text-white'}
              `}>
                {getIcon(item.icon)}
              </div>
              <div className="flex-1">
                <span className="text-sm font-semibold block">{item.label}</span>
                <span className="text-xs text-slate-500">{item.description}</span>
              </div>
              <div className={`w-2 h-2 rounded-full transition-all duration-200 ${false /* isActive */ ? 'bg-emerald-400 shadow-lg shadow-emerald-400/50' : 'bg-slate-700 group-hover:bg-slate-500'}`}></div>
            </NavLink>
          ))}
        </nav>

        {/* Bottom section - Bot Status */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800/50 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-800/40 rounded-2xl p-4 border border-slate-700/30">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">Bot Status</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-lg shadow-emerald-400/50"></span>
                <span className="text-xs text-emerald-400 font-medium">Online</span>
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Uptime</span>
                <span className="text-slate-300 font-medium">15 days, 8h</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Active Strategies</span>
                <span className="text-cyan-400 font-medium">3</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
