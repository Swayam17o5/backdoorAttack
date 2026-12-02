import { Cpu, HardDrive, LayoutGrid, Package } from 'lucide-react';

export default function ModelInfo({ results }) {
  const filename = results?.filename || "model.pth";
  const framework = results?.framework === 'keras' ? 'TensorFlow/Keras' : 'PyTorch';
  
  const INFO = [
    { icon: Package, label: "Framework", value: framework },
    { icon: Cpu, label: "Architecture", value: "ResNet-18" },
    { icon: LayoutGrid, label: "Classes", value: "10 (CIFAR-10)" },
    { icon: HardDrive, label: "File Size", value: "44.8 MB" }
  ];

  return (
    <div className="card p-6 h-full flex flex-col group hover:border-surface-3 transition-colors">
      <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Model Signature</h3>
      
      <div className="flex items-center justify-between mb-6 pb-6 border-b border-surface-3">
        <div className="flex-1 truncate pr-4">
          <h4 className="text-lg font-bold text-white mb-1 truncate" title={filename}>{filename}</h4>
          <p className="text-[10px] text-gray-500 font-mono truncate">MD5: a8f29c4b7e19d3f...</p>
        </div>
        <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold rounded-md shrink-0">
          PARSED
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 flex-1">
        {INFO.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-surface-2/50 p-3 rounded-lg border border-transparent group-hover:border-surface-3/50 transition-colors">
              <div className="flex items-center gap-2 mb-2 text-gray-400">
                <Icon size={14} />
                <span className="text-[10px] font-semibold uppercase">{item.label}</span>
              </div>
              <p className="text-sm font-bold text-gray-200">{item.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
