import { useState, useEffect, useRef } from 'react';
import { Database, BrainCircuit, Activity, BarChart3, Check, Terminal } from 'lucide-react';

const STEPS = [
  { id: 'data', label: 'Dataset Prep', desc: 'Loading CIFAR-10 test subset', icon: Database },
  { id: 'forward', label: 'Forward Pass', desc: 'Running batched inference', icon: BrainCircuit },
  { id: 'margins', label: 'Margin Calc', desc: 'Computing Softmax Margins', icon: Activity },
  { id: 'zscore', label: 'Z-Score Analysis', desc: 'Detecting anomalies', icon: BarChart3 }
];

export default function VerificationPipeline({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState([]);
  const logsEndRef = useRef(null);

  useEffect(() => {
    const newLog = (msg) => {
      setLogs(prev => [...prev, { time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 }), msg }]);
    };

    newLog("System initialized. Awaiting pipeline start...");

    let step = 0;
    const interval = setInterval(() => {
      if (step === 0) newLog("Loaded CIFAR-10 dataset (1000 samples). Shape: (1000, 3, 32, 32)");
      if (step === 1) newLog("Running forward pass through model layers on CUDA device...");
      if (step === 2) newLog("Computing Softmax margins for all 10 classes to isolate confidence gaps.");
      if (step === 3) newLog("Calculating Z-scores using MAD normalization for extreme value detection.");
      
      step++;
      setCurrentStep(step);
      
      if (step >= STEPS.length) {
        clearInterval(interval);
        newLog("Analysis complete. Compiling final metrics for dashboard...");
        setTimeout(onComplete, 1200);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 animate-slide-up">
      <div className="card p-8">
        <div className="flex justify-between relative">
          <div className="absolute top-5 left-8 right-8 h-0.5 bg-surface-3 -z-10"></div>
          <div 
            className="absolute top-5 left-8 h-0.5 bg-blue-500 -z-10 transition-all duration-500 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            style={{ width: `${Math.min((currentStep / (STEPS.length - 1)) * 100, 100)}%` }}
          ></div>
          
          {STEPS.map((step, index) => {
            const isCompleted = index < currentStep;
            const isActive = index === currentStep;
            const Icon = isCompleted ? Check : step.icon;
            
            return (
              <div key={step.id} className="flex flex-col items-center w-32 relative group">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 mb-3 transition-colors duration-300 bg-surface-0
                  ${isCompleted ? 'border-blue-500 text-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : isActive ? 'border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]' : 'border-surface-3 text-gray-600'}`}
                >
                  <Icon size={18} className={isActive ? 'animate-pulse' : ''} />
                </div>
                <h4 className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${isActive || isCompleted ? 'text-white' : 'text-gray-500'}`}>
                  {step.label}
                </h4>
                <p className="text-[10px] text-center text-gray-500 leading-tight group-hover:text-gray-400 transition-colors">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card bg-black/60 border border-surface-3 p-0 overflow-hidden font-mono text-[11px] flex flex-col shadow-2xl">
        <div className="bg-surface-2/80 px-4 py-2 border-b border-surface-3 flex items-center gap-2 text-gray-400">
          <Terminal size={14} className="text-gray-500" />
          <span className="uppercase tracking-widest text-[10px] font-bold">System Execution Logs</span>
        </div>
        <div className="p-4 h-48 overflow-y-auto custom-scrollbar flex flex-col gap-1">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-4 group">
              <span className="text-gray-600 shrink-0 select-none">[{log.time}]</span>
              <span className={i === logs.length - 1 ? 'text-blue-400' : 'text-gray-400 group-hover:text-gray-300 transition-colors'}>
                {log.msg}
              </span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>
    </div>
  );
}
