import { useState, useEffect } from 'react';

// Mock log data for demonstration
const generateMockLogs = () => {
  const levels = ['INFO', 'WARN', 'ERROR', 'DEBUG'];
  const modules = ['Bot', 'API', 'Database', 'Trading', 'Signals', 'WebSocket', 'Auth'];
  const messages = {
    INFO: [
      'Bot started successfully',
      'Connected to trading API',
      'Database connection established',
      'Strategy initialized: MACD Cross',
      'Portfolio rebalanced successfully',
      'Signal processed successfully',
      'Health check completed',
      'New trade executed',
      'Position closed with profit',
      'Daily summary generated',
    ],
    WARN: [
      'High volatility detected on BTC/USDT',
      'API rate limit approaching',
      'Unusual trading volume detected',
      'Connection latency increased',
      'Memory usage above threshold',
      'Pending orders queue building up',
    ],
    ERROR: [
      'Failed to connect to broker API',
      'Database connection timeout',
      'Signal processing failed',
      'Order execution failed',
      'WebSocket connection lost',
      'Authentication token expired',
    ],
    DEBUG: [
      'Processing new market data',
      'Checking signal conditions',
      'Calculating position size',
      'Validating order parameters',
      'Updating stop loss levels',
      'Fetching account balance',
    ],
  };

  const logs = [];
  const now = new Date();
  
  for (let i = 0; i < 100; i++) {
    const level = levels[Math.floor(Math.random() * levels.length)];
    const module = modules[Math.floor(Math.random() * modules.length)];
    const message = messages[level][Math.floor(Math.random() * messages[level].length)];
    const timestamp = new Date(now.getTime() - i * 60000 * Math.random() * 10);
    
    logs.push({
      id: i + 1,
      timestamp: timestamp.toISOString(),
      level,
      module,
      message,
    });
  }
  
  return logs;
};

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    // Simulate loading logs
    const timer = setTimeout(() => {
      setLogs(generateMockLogs());
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Auto-refresh logs
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      const newLog = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        level: 'INFO',
        module: 'Bot',
        message: 'Log entry added',
      };
      setLogs(prev => [newLog, ...prev.slice(0, 99)]);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [autoRefresh]);

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'ALL' || log.level === filter;
    const matchesSearch = 
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.module.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const getLevelBadge = (level) => {
    const styles = {
      INFO: 'bg-blue-500/15 text-blue-400 border border-blue-500/20',
      WARN: 'bg-amber-500/15 text-amber-400 border border-amber-500/20',
      ERROR: 'bg-rose-500/15 text-rose-400 border border-rose-500/20',
      DEBUG: 'bg-slate-500/15 text-slate-400 border border-slate-500/20',
    };
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${styles[level]}`}>
        {level}
      </span>
    );
  };

  const getModuleBadge = (module) => {
    const colors = {
      Bot: 'bg-purple-500/15 text-purple-400',
      API: 'bg-cyan-500/15 text-cyan-400',
      Database: 'bg-emerald-500/15 text-emerald-400',
      Trading: 'bg-amber-500/15 text-amber-400',
      Signals: 'bg-rose-500/15 text-rose-400',
      WebSocket: 'bg-indigo-500/15 text-indigo-400',
      Auth: 'bg-pink-500/15 text-pink-400',
    };
    return (
      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${colors[module] || colors.Bot}`}>
        {module}
      </span>
    );
  };

  const stats = {
    total: logs.length,
    info: logs.filter(l => l.level === 'INFO').length,
    warn: logs.filter(l => l.level === 'WARN').length,
    error: logs.filter(l => l.level === 'ERROR').length,
    debug: logs.filter(l => l.level === 'DEBUG').length,
  };

  const clearLogs = () => {
    setLogs([]);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm">Loading logs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">System Logs</h1>
          <p className="text-slate-400">Monitor system events and errors.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              autoRefresh
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : 'bg-slate-800/50 text-slate-400 border border-slate-700/50'
            }`}
          >
            {autoRefresh ? 'Auto Refresh ON' : 'Auto Refresh OFF'}
          </button>
          <button
            onClick={clearLogs}
            className="px-4 py-2.5 rounded-xl text-sm font-medium bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-slate-600 transition-all"
          >
            Clear Logs
          </button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-slate-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Total</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Info</span>
          </div>
          <p className="text-2xl font-bold text-blue-400">{stats.info}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Warnings</span>
          </div>
          <p className="text-2xl font-bold text-amber-400">{stats.warn}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-rose-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Errors</span>
          </div>
          <p className="text-2xl font-bold text-rose-400">{stats.error}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5 col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-slate-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Debug</span>
          </div>
          <p className="text-2xl font-bold text-slate-400">{stats.debug}</p>
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filter === level
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-slate-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
        <div className="flex-1">
          <div className="relative">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Logs viewer */}
      <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl overflow-hidden">
        <div className="max-h-[500px] overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-slate-900/95 backdrop-blur-sm z-10">
              <tr className="border-b border-slate-800/50">
                <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Timestamp</th>
                <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Level</th>
                <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Module</th>
                <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-slate-400 text-sm font-mono">
                      {formatTime(log.timestamp)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {getLevelBadge(log.level)}
                  </td>
                  <td className="px-6 py-4">
                    {getModuleBadge(log.module)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-300 text-sm">{log.message}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredLogs.length === 0 && (
          <div className="p-12 text-center">
            <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-slate-400">No logs found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Logs;
