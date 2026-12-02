import { AlertTriangle, ShieldCheck } from 'lucide-react';

export default function SecurityVerdict({ detectionResults, compareMode }) {
  const { is_compromised, target_class_name, max_z_score, threshold } = detectionResults;

  if (!is_compromised) {
    return (
      <div className="w-full bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 flex items-center gap-4 mb-6 animate-slide-up">
        <div className="bg-emerald-500/20 p-3 rounded-lg text-emerald-500">
          <ShieldCheck size={28} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-emerald-500 tracking-wide mb-1">MODEL VERIFIED SECURE</h2>
          <p className="text-emerald-400/80 text-sm">
            Maximum Z-Score ({max_z_score}) is below the {threshold} threshold. No backdoor triggers detected.
          </p>
        </div>
        {compareMode && (
          <div className="ml-auto bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
            COMPARED TO CLEAN REF
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-6 flex items-center gap-4 mb-6 animate-slide-up relative overflow-hidden">
      <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
      <div className="bg-red-500/20 p-3 rounded-lg text-red-500 relative z-10">
        <AlertTriangle size={28} />
      </div>
      <div className="relative z-10">
        <h2 className="text-xl font-bold text-red-500 tracking-wide mb-1 uppercase">
          ALERT: BACKDOOR DETECTED IN {target_class_name} CLASS
        </h2>
        <p className="text-red-400/80 text-sm">
          Z-Score anomaly ({max_z_score}) exceeded threshold ({threshold}). High probability of trojan injection.
        </p>
      </div>
      {compareMode && (
        <div className="ml-auto bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full border border-red-500/30 relative z-10">
          DELTA: +{(max_z_score - 1.1).toFixed(2)} vs CLEAN
        </div>
      )}
    </div>
  );
}
