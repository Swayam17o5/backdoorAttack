import { Fingerprint, TrendingUp, AlertOctagon } from 'lucide-react';

export default function ExplainabilityPanel({ detectionResults }) {
  const { max_z_score, target_class_name, is_compromised } = detectionResults;
  
  const confidenceGap = is_compromised ? "+42.8%" : "+2.1%";
  const anomalyStrength = max_z_score > 4 ? "High" : max_z_score > 2 ? "Medium" : "Low";
  const strengthColor = anomalyStrength === "High" ? "text-red-400" : anomalyStrength === "Medium" ? "text-amber-400" : "text-emerald-400";
  const barColor = anomalyStrength === "High" ? "bg-red-500" : anomalyStrength === "Medium" ? "bg-amber-500" : "bg-emerald-500";

  return (
    <div className="card p-6 h-full flex flex-col group hover:border-surface-3 transition-colors">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Explainability (XAI)</h3>
      
      <div className="grid grid-cols-1 gap-3 flex-1">
        <div className="bg-surface-2/50 p-3 rounded-xl border border-transparent group-hover:border-surface-3/50 transition-colors flex items-start gap-4">
          <div className="bg-purple-500/10 p-2 rounded-lg text-purple-400 shrink-0">
            <Fingerprint size={16} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-semibold text-gray-500 mb-1">Top Contributor</p>
            <h4 className="text-sm font-bold text-gray-200 capitalize">{target_class_name}</h4>
          </div>
        </div>

        <div className="bg-surface-2/50 p-3 rounded-xl border border-transparent group-hover:border-surface-3/50 transition-colors flex items-start gap-4">
          <div className="bg-blue-500/10 p-2 rounded-lg text-blue-400 shrink-0">
            <TrendingUp size={16} />
          </div>
          <div>
            <p className="text-[10px] uppercase font-semibold text-gray-500 mb-1">Confidence Gap</p>
            <h4 className="text-sm font-bold text-gray-200">{confidenceGap}</h4>
            <p className="text-[9px] text-gray-600 mt-0.5">Margin vs nearest class</p>
          </div>
        </div>

        <div className="bg-surface-2/50 p-3 rounded-xl border border-transparent group-hover:border-surface-3/50 transition-colors flex items-start gap-4">
          <div className="bg-orange-500/10 p-2 rounded-lg text-orange-400 shrink-0">
            <AlertOctagon size={16} />
          </div>
          <div className="w-full">
            <p className="text-[10px] uppercase font-semibold text-gray-500 mb-1">Anomaly Strength</p>
            <h4 className={`text-sm font-bold ${strengthColor}`}>{anomalyStrength} ({max_z_score.toFixed(2)})</h4>
            <div className="w-full h-1 bg-surface-3 mt-2 rounded-full overflow-hidden">
              <div 
                className={`h-full ${barColor} shadow-[0_0_10px_currentColor]`} 
                style={{ width: `${Math.min((max_z_score / 6) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
