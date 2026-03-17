import { useState, useEffect } from 'react';
import { tradesAPI } from '../services/api';

const Trades = () => {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        const response = await tradesAPI.getAll();
        setTrades(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch trades:', err);
        setError('Failed to load trades');
        setLoading(false);
      }
    };
    fetchTrades();
  }, []);

  const filteredTrades = trades.filter(trade => {
    const matchesFilter = filter === 'ALL' || trade.status === filter;
    const matchesSearch = trade.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trade.strategy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatDate = (date) => {
    if (!date) return '-';
    return new Date(date).toLocaleString();
  };

  const getStatusBadge = (status) => {
    const isOpen = status === 'OPEN';
    return (
      <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
        isOpen 
          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' 
          : 'bg-slate-700/30 text-slate-400 border border-slate-600/30'
      }`}>
        {status}
      </span>
    );
  };

  const getDirectionBadge = (direction) => {
    const isBuy = direction === 'BUY';
    return (
      <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
        isBuy 
          ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20' 
          : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
      }`}>
        {direction}
      </span>
    );
  };

  const getPnLClass = (pnl) => {
    if (!pnl) return 'text-slate-400';
    return pnl >= 0 ? 'text-emerald-400' : 'text-rose-400';
  };

  const stats = {
    total: trades.length,
    open: trades.filter(t => t.status === 'OPEN').length,
    closed: trades.filter(t => t.status === 'CLOSED').length,
    totalPnL: trades.reduce((acc, t) => acc + (t.pnl || 0), 0),
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm">Loading trades...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Trades</h1>
          <p className="text-slate-400">Manage and monitor your trading positions.</p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Total Trades</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Open Positions</span>
          </div>
          <p className="text-2xl font-bold text-emerald-400">{stats.open}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-slate-500/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Closed</span>
          </div>
          <p className="text-2xl font-bold text-slate-300">{stats.closed}</p>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${stats.totalPnL >= 0 ? 'bg-emerald-500/15' : 'bg-rose-500/15'}`}>
              <svg className={`w-4 h-4 ${stats.totalPnL >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-slate-500 text-sm">Total P&L</span>
          </div>
          <p className={`text-2xl font-bold ${getPnLClass(stats.totalPnL)}`}>
            {stats.totalPnL >= 0 ? '+' : ''}{formatCurrency(stats.totalPnL)}
          </p>
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          {['ALL', 'OPEN', 'CLOSED'].map((status) => (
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

      {/* Trades table */}
      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center">
          <p className="text-red-400">{error}</p>
        </div>
      ) : filteredTrades.length === 0 ? (
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-12 text-center">
          <svg className="w-16 h-16 text-slate-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <p className="text-slate-400">No trades found</p>
        </div>
      ) : (
        <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800/50">
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Pair</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Direction</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Entry Price</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">SL / TP</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Quantity</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Strategy</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">P&L</th>
                  <th className="text-left text-slate-500 text-xs font-semibold uppercase tracking-wider px-6 py-4">Entry Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/30">
                {filteredTrades.map((trade) => (
                  <tr key={trade._id} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-white font-semibold">{trade.pair}</span>
                      <p className="text-xs text-slate-500 mt-0.5">{trade.timeframe}</p>
                    </td>
                    <td className="px-6 py-4">
                      {getDirectionBadge(trade.direction)}
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {formatCurrency(trade.entry_price)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs">
                        <p className="text-rose-400 font-medium">SL: {formatCurrency(trade.stop_loss)}</p>
                        <p className="text-emerald-400 font-medium">TP: {formatCurrency(trade.take_profit)}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 font-medium">
                      {trade.quantity}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-300 font-medium">{trade.strategy}</span>
                      <p className="text-xs text-slate-500 mt-0.5">{trade.mode}</p>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(trade.status)}
                    </td>
                    <td className="px-6 py-4">
                      {trade.pnl !== undefined ? (
                        <span className={`font-bold ${getPnLClass(trade.pnl)}`}>
                          {trade.pnl >= 0 ? '+' : ''}{formatCurrency(trade.pnl)}
                          <span className="text-xs ml-1">
                            ({trade.pnl_pct ? (trade.pnl_pct >= 0 ? '+' : '') + trade.pnl_pct.toFixed(2) + '%' : ''})
                          </span>
                        </span>
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-400 text-sm">{formatDate(trade.entry_time)}</span>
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

export default Trades;
