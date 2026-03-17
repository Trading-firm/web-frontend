const StatCard = ({ title, value, change, changeType, icon, prefix = '', suffix = '' }) => {
  const isPositive = changeType === 'positive';
  
  return (
    <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-5 hover:border-slate-700/50 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-slate-800/50 group-hover:bg-slate-800 transition-colors">
          {icon}
        </div>
        {change !== undefined && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${
            isPositive 
              ? 'bg-emerald-500/15 text-emerald-400' 
              : 'bg-red-500/15 text-red-400'
          }`}>
            {isPositive ? '↑' : '↓'} {Math.abs(change)}%
          </span>
        )}
      </div>
      <div>
        <p className="text-slate-500 text-sm mb-1">{title}</p>
        <p className="text-2xl font-bold text-white">
          {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
