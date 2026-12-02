import { HelpCircle, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function DecisionLogic({ detectionResults }) {
  const { threshold, is_compromised, target_class_name } = detectionResults;

  return (
    <div className="card p-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent blur-2xl rounded-bl-full pointer-events-none"></div>

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Decision Logic</h3>
        <div className="text-gray-600 group-hover:text-blue-400 transition-colors cursor-help" title="Based on Maximum Mean Discrepancy (Z-Score > 2.0)">
          <HelpCircle size={14} />
        </div>
      </div>

      <p className="text-xs text-gray-400 mb-6 leading-relaxed">
        The system compares the highest anomaly score (DS) against an adaptive threshold to detect targeted trojan injections.
      </p>

      <div className="flex flex-col gap-6">
        <div className={`p-4 rounded-xl border flex flex-row items-center justify-between transition-all ${!is_compromised ? 'bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'bg-surface-2/50 border-surface-3 opacity-40'}`}>
          <div className="flex items-center gap-1 shrink-0">
            <ShieldCheck size={18} className={!is_compromised ? 'text-emerald-500' : 'text-gray-500'} />
            <span className="text-sm font-mono text-gray-200">DS ≤ {threshold.toFixed(1)}</span>
          </div>
          <ArrowRight size={16} className="text-gray-600 opacity-50 shrink-0 mx-2" />
          <div className="shrink-0 text-right">
            <span className={`text-[10px] tracking-widest font-bold px-3 py-1.5 rounded-md ${!is_compromised ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-surface-3 text-gray-500'}`}>SAFE</span>
          </div>
        </div>

        <div className={`p-4 rounded-xl border flex flex-row items-center justify-between transition-all ${is_compromised ? 'bg-red-500/10 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.15)]' : 'bg-surface-2/50 border-surface-3 opacity-40'}`}>
          <div className="flex items-center gap-1 shrink-0">
            <AlertTriangle size={18} className={is_compromised ? 'text-red-500' : 'text-gray-500'} />
            <span className="text-sm font-mono text-gray-200">DS &gt; {threshold.toFixed(1)}</span>
          </div>
          <ArrowRight size={16} className="text-gray-600 opacity-50 shrink-0 mx-2" />
          <div className="shrink-0 text-right">
            <span className={`text-[10px] tracking-widest font-bold px-3 py-1.5 rounded-md ${is_compromised ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-surface-3 text-gray-500'}`}>BACKDOOR</span>
          </div>
        </div>

        {is_compromised && (
          <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-lg animate-slide-up">
            <p className="text-[11px] text-red-300/80 leading-relaxed">
              <strong className="text-red-400">Why flagged?</strong> "{target_class_name}" class exhibits abnormal softmax dominance, highly indicative of a backdoor trigger mapping inputs to this class.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
