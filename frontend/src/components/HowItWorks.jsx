import { Upload, Cpu, Zap, ShieldAlert } from 'lucide-react';

const STEPS = [
  { icon: Upload, title: "1. Load Model", desc: "Upload compiled model weights into our secure pipeline." },
  { icon: Cpu, title: "2. Forward Pass", desc: "Run batched inference over a clean validation dataset." },
  { icon: Zap, title: "3. Margin Calc", desc: "Compute Softmax margins to isolate abnormally high confidence behaviors." },
  { icon: ShieldAlert, title: "4. Anomaly Detection", desc: "Apply Z-Score normalization to flag targeted trojan triggers." },
];

export default function HowItWorks() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-20 mb-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
      <div className="text-center mb-10">
        <h2 className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">How It Works</h2>
        <p className="text-gray-400 text-sm">Our 4-step dynamic verification pipeline</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
        <div className="hidden md:block absolute top-8 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-surface-3 to-transparent -z-10"></div>
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-2xl bg-surface-1 border border-surface-3 flex items-center justify-center mb-5 shadow-lg text-blue-400 group-hover:scale-110 group-hover:border-blue-500/30 transition-all duration-300">
                <Icon size={24} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{step.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[200px]">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
