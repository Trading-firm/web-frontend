import { useState, useEffect } from 'react';
import { signalsAPI } from '../services/api';

const Signals = () => {
  const [signals, setSignals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchSignals = async () => {
      try {
        const response = await signalsAPI.getAll();
        setSignals(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch signals:', err);
        setError('Failed to load signals');
        setLoading(false);
      }
    };
    fetchSignals();
  }, []);

  const filteredSignals = signals.filter(signal => {
    const matchesFilter = filter === 'ALL' || 
      (filter === 'ACTED' && signal.acted_on) ||
      (filter === 'PENDING' && !signal.acted_on);
    const matchesSearch = signal.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
      signal.strategy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleString();
  };

  const formatPrice = (value) => {
    if (value === undefined || value === null) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value, decimals = 2) => {
    if (value === undefined || value === null) return '-';
    return value.toFixed(decimals);
  };

  const getSignalBadge = (signal_type) => {
    const isBuy = signal_type === 'BUY';
    return (
      <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
        isBuy 
          ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20' 
          : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
      }`}>
        {signal_type}
      </span>
    );
  };

  const getStatusBadge = (signal) => {
    if (signal.acted_on) {
      if (signal.outcome === 'WIN') {
        return (
          <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
            WIN
          </span>
        );
      } else if (signal.outcome === 'LOSS') {
        return (
          <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/20">
            LOSS
          </span>
        );
      }
      return (
        <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/15 text-purple-400 border border-purple-500/20">
          ACTED
        </span>
      );
    }
    return (
      <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/20">
        PENDING
      </span>
    );
  };

  const stats = {
    total: signals.length,
    acted: signals.filter(s => s.acted_on).length,
    pending: signals.filter(s => !s.acted_on).length,
    wins: signals.filter(s => s.outcome === 'WIN').length,
    losses: signals.filter(s => s.outcome === 'LOSS').length,
  };

  const winRate = stats.acted > 0 ? ((stats.wins / stats.acted) * 100).toFixed(1) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm">Loading signals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Signals</h1>
          <p className="text-slate-400">View and manage trading signals.</p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Total</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Acted On</span>
          </div>
          <p className="text-2xl font-bold text-purple-400">{stats.acted}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Pending</span>
          </div>
          <p className="text-2xl font-bold text-amber-400">{stats.pending}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Wins</span>
          </div>
          <p className="text-2xl font-bold text-emerald-400">{stats.wins}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5 col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Win Rate</span>
          </div>
          <p className="text-2xl font-bold text-cyan-400">{winRate}%</p>
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {['ALL', 'PENDING', 'ACTED'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                filter === status
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-slate-600'
              }`}
            >
              {status}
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
              placeholder="Search by pair or strategy..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/30 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Signals table */}
      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center">
          <p className="text-red-400">{error}</p>
        </div>
      ) : filteredSignals.length === 0 ? (
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-12 text-center">
          <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <p className="text-slate-400">No signals found</p>
        </div>
      ) : (
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800/50">
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Pair</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Signal</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Price</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">EMA</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">RSI</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">ATR</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Strategy</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/30">
                {filteredSignals.map((signal) => (
                  <tr key={signal._id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{signal.pair}</span>
                      <p className="text-xs text-slate-500 mt-0.5">{signal.timeframe}</p>
                    </td>
                    <td className="px-6 py-4">
                      {getSignalBadge(signal.signal_type)}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {formatPrice(signal.close_price)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-400">
                        <p>F: {formatNumber(signal.ema_fast)}</p>
                        <p>S: {formatNumber(signal.ema_slow)}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {formatNumber(signal.rsi)}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {formatNumber(signal.atr)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-300 font-medium">{signal.strategy}</span>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(signal)}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-400 text-sm">{formatDate(signal.created_at)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signals;
