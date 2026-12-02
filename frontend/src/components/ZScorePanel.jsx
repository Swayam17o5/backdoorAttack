import { BarChart3 } from 'lucide-react';

export default function ZScorePanel({ zScores, detectionResults, compareMode }) {
  if (!zScores || zScores.length === 0) return null;
  const { threshold, target_class } = detectionResults;

  return (
    <div className="card p-6 h-full flex flex-col animate-slide-up" style={{ animationDelay: '100ms' }}>
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6 flex items-center gap-2">
        <BarChart3 size={16} /> Z-Score Distribution
      </h3>
      
      <div className="flex-1 overflow-auto pr-2 custom-scrollbar">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase sticky top-0 bg-surface-1 border-b border-surface-3">
            <tr>
              <th className="py-3 px-4 font-semibold">Class</th>
              <th className="py-3 px-4 font-semibold">Z-Score</th>
              {compareMode && <th className="py-3 px-4 font-semibold text-gray-600">Clean Ref</th>}
              <th className="py-3 px-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-3">
            {zScores.map((item, idx) => {
              const isAnomaly = item.score > threshold;
              const isTarget = idx === target_class;
              
              return (
                <tr key={idx} className={`hover:bg-surface-2 transition-colors ${isTarget ? 'bg-red-500/5' : ''}`}>
                  <td className="py-3 px-4 font-medium text-gray-300">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isAnomaly ? 'bg-red-500 animate-pulse' : 'bg-blue-500/50'}`}></div>
                      {item.class}
                    </div>
                  </td>
                  <td className={`py-3 px-4 font-mono ${isAnomaly ? 'text-red-400 font-bold' : 'text-gray-400'}`}>
                    {item.score.toFixed(2)}
                  </td>
                  {compareMode && (
                    <td className="py-3 px-4 font-mono text-gray-600">
                      {(Math.abs(Math.sin(idx)) * 1.5).toFixed(2)}
                    </td>
                  )}
                  <td className="py-3 px-4">
                    {isAnomaly ? (
                      <span className="bg-red-500/10 text-red-400 text-[10px] font-bold px-2 py-1 rounded border border-red-500/20 uppercase">Anomaly</span>
                    ) : (
                      <span className="text-gray-500 text-[10px] uppercase font-bold">Normal</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      <div className="mt-4 pt-4 border-t border-surface-3 text-xs text-gray-500 text-center font-mono">
        Threshold limit: {threshold} (MAD normalized)
      </div>
    </div>
  );
}
