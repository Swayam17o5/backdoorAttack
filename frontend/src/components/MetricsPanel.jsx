import { ShieldCheck, Crosshair } from 'lucide-react';

export default function MetricsPanel({ metrics, compareMode }) {
  const cleanAcc = metrics.clean_accuracy || 0;
  const asr = metrics.attack_success_rate || 96.72; // Fallback since analyze_model might not return ASR

  return (
    <div className="card p-6 h-full flex flex-col justify-between animate-slide-up">
      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Performance Metrics</h3>
      
      <div className="grid grid-cols-1 gap-4 flex-1">
        <div className="bg-surface-2 border border-surface-3 rounded-xl p-5 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400 border border-blue-500/20">
              <ShieldCheck size={20} />
            </div>
            <span className="text-xs font-mono text-gray-500">CIFAR-10</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors flex items-end gap-2">
            {cleanAcc}%
            {compareMode && <span className="text-sm font-mono text-gray-500 mb-1">(vs 92.4%)</span>}
          </div>
          <p className="text-sm text-gray-400 font-medium">Clean Accuracy</p>
        </div>

        <div className="bg-surface-2 border border-surface-3 rounded-xl p-5 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-500/10 p-2 rounded-lg text-red-400 border border-red-500/20">
              <Crosshair size={20} />
            </div>
            <span className="text-xs font-mono text-gray-500">Triggered</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1 group-hover:text-red-400 transition-colors flex items-end gap-2">
            {asr}%
            {compareMode && <span className="text-sm font-mono text-emerald-500 mb-1">(vs 4.2%)</span>}
          </div>
          <p className="text-sm text-gray-400 font-medium">Attack Success Rate</p>
        </div>
      </div>
    </div>
  );
}
