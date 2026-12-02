import { ShieldCheck, Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-surface-2 bg-surface-0/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500/10 p-2 rounded-lg border border-blue-500/20">
            <ShieldCheck className="text-blue-500" size={20} />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">Backdoor Verification Scanner</h1>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">System Active</span>
        </div>
      </div>
    </header>
  );
}
