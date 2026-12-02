import { useState } from 'react';
import SecurityVerdict from './SecurityVerdict';
import MetricsPanel from './MetricsPanel';
import ZScorePanel from './ZScorePanel';
import EvidenceGallery from './EvidenceGallery';
import ModelInfo from './ModelInfo';
import DecisionLogic from './DecisionLogic';
import ExplainabilityPanel from './ExplainabilityPanel';
import { Download, ToggleLeft, ToggleRight } from 'lucide-react';

export default function DashboardGrid({ results }) {
  const [compareMode, setCompareMode] = useState(false);

  if (!results) return null;
  const { metrics, detection_results, z_scores } = results;

  const handleExport = () => {
    alert("Generating PDF Report...\n[Mock functionality] In a full release, this would trigger a download of the PDF containing Model Signature, Security Verdict, and Z-Score charts.");
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 pb-12 animate-slide-up">
      {/* Header Actions */}
      <div className="flex justify-end items-center gap-4 mb-2">
        <button 
          onClick={() => setCompareMode(!compareMode)}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors"
        >
          {compareMode ? <ToggleRight size={24} className="text-blue-500" /> : <ToggleLeft size={24} />}
          Compare with Clean Model
        </button>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-surface-2 hover:bg-surface-3 border border-surface-3 text-white px-4 py-2 rounded-lg transition-all shadow-md hover:shadow-lg"
        >
          <Download size={14} /> Export Report
        </button>
      </div>

      {/* BAND 1: Integrated Verdict Alert */}
      <SecurityVerdict detectionResults={detection_results} />
      
      {/* BAND 2: Model Context & Logic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ModelInfo results={results} />
        <DecisionLogic detectionResults={detection_results} />
        <ExplainabilityPanel detectionResults={detection_results} />
      </div>

      {/* BAND 3: Metrics and Z-Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 h-full">
          <MetricsPanel metrics={metrics} compareMode={compareMode} />
        </div>
        <div className="lg:col-span-2 h-full">
          <ZScorePanel zScores={z_scores} detectionResults={detection_results} compareMode={compareMode} />
        </div>
      </div>
      
      {/* BAND 4: Mathematical Evidence */}
      <div className="mt-6">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6 ml-1">Mathematical Evidence</h3>
        <EvidenceGallery compareMode={compareMode} />
      </div>
    </div>
  );
}
