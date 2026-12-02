import { ImageIcon } from 'lucide-react';

const CHARTS = [
  { id: 'conf', title: 'Confidence Distribution', desc: 'Clean vs Backdoored model confidence scores', src: '/assets/accuracy_comparison.png' },
  { id: 'zscore', title: 'Z-Score Analysis', desc: 'Class-wise anomaly distribution', src: '/assets/zscore_chart.png' },
  { id: 'margin', title: 'Margin Distribution', desc: 'Softmax margins across classes', src: '/assets/margin_distribution.png' }
];

export default function EvidenceGallery({ compareMode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
      {CHARTS.map((chart) => (
        <div key={chart.id} className="card overflow-hidden group">
          <div className="h-48 bg-surface-2 relative overflow-hidden flex items-center justify-center p-4 border-b border-surface-3">
            <img 
              src={chart.src} 
              alt={chart.title} 
              className="max-h-full object-contain group-hover:scale-105 transition-transform duration-500" 
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden absolute inset-0 items-center justify-center text-gray-500 flex-col gap-2">
              <ImageIcon size={32} className="opacity-50" />
              <span className="text-xs">Image unavailable</span>
            </div>
            {compareMode && (
              <div className="absolute top-2 right-2 bg-blue-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider shadow-lg">
                Showing Delta vs Clean
              </div>
            )}
          </div>
          <div className="p-5 h-[104px] flex flex-col justify-center bg-surface-1">
            <h4 className="text-sm font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{chart.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{chart.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
