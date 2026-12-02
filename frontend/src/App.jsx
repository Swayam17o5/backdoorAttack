import { useState, useCallback } from 'react';
import Header from './components/Header';
import ModelUploader from './components/ModelUploader';
import VerificationPipeline from './components/VerificationPipeline';
import DashboardGrid from './components/DashboardGrid';
import HowItWorks from './components/HowItWorks';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import './index.css';

/**
 * State machine:  IDLE â†’ ANALYZING â†’ COMPLETE
 *                            â†˜ ERROR
 */
export default function App() {
  const [appState, setAppState]     = useState('IDLE');
  const [scanResults, setScanResults] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleUploadComplete = useCallback((data, error) => {
    if (error || !data || data.status === 'error') {
      setAppState('ERROR');
      setErrorMessage(
        error?.message ||
        data?.message ||
        'Failed to connect to the backend. Ensure Uvicorn is running on port 8000.'
      );
      return;
    }
    setScanResults(data);
    setAppState('ANALYZING');
  }, []);

  const handlePipelineComplete = useCallback(() => {
    setAppState('COMPLETE');
  }, []);

  const handleReset = useCallback(() => {
    setAppState('IDLE');
    setScanResults(null);
    setErrorMessage('');
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)' }}>
      {/* Subtle grid texture */}
      <div className="grid-bg" />

      <Header />

      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: appState === 'COMPLETE' ? 'flex-start' : 'center',
        padding: appState === 'COMPLETE' ? '96px 32px 48px' : '80px 32px 48px',
        position: 'relative', zIndex: 1,
      }}>

        {/* â”€â”€ IDLE â”€â”€ */}
        {appState === 'IDLE' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px', width: '100%' }}>
            <div style={{ textAlign: 'center' }} className="animate-slide-up">
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase',
                color: 'var(--blue-bright)', background: 'rgba(59,130,246,0.08)',
                border: '1px solid rgba(59,130,246,0.18)', padding: '4px 14px', borderRadius: '20px',
                fontFamily: 'var(--font-mono)', marginBottom: '16px',
              }}>
                â—  MM-BD Detection Active
              </div>
              <h1 style={{
                fontSize: '32px', fontWeight: 700, color: 'var(--text-primary)',
                letterSpacing: '-0.02em', marginBottom: '10px',
              }}>Upload a Model for Verification</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto', lineHeight: 1.7 }}>
                Detect backdoor triggers using Softmax Margin + Z-Score anomaly
                analysis based on MM-BD (Wang et al., IEEE S&amp;P 2024).
              </p>
            </div>
            <ModelUploader onUploadComplete={handleUploadComplete} disabled={false} />
            <HowItWorks />
          </div>
        )}

        {/* â”€â”€ ANALYZING â”€â”€ */}
        {appState === 'ANALYZING' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: '8px' }} className="animate-slide-up">
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                Running Verification Pipeline
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                Analyzing model weights and computing softmax marginsâ€¦
              </p>
            </div>
            <VerificationPipeline onComplete={handlePipelineComplete} />
          </div>
        )}

        {/* â”€â”€ COMPLETE â”€â”€ */}
        {appState === 'COMPLETE' && scanResults && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', gap: '0' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }} className="animate-slide-up">
              <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                Scan Results
              </h2>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {new Date().toLocaleString()} Â· {scanResults.filename ?? 'model.pth'}
              </p>
            </div>

            <DashboardGrid results={scanResults} />

            <button onClick={handleReset} className="btn-primary" style={{ marginTop: '28px' }}>
              <RotateCcw size={14} />
              Scan Another Model
            </button>
          </div>
        )}

        {/* â”€â”€ ERROR â”€â”€ */}
        {appState === 'ERROR' && (
          <div style={{ maxWidth: '520px', width: '100%' }} className="animate-slide-up">
            <div className="card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                  background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <AlertTriangle size={20} color="var(--amber)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
                    Connection Error
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6 }}>{errorMessage}</p>
                  <button onClick={handleReset} className="btn-primary" style={{ marginTop: '16px', fontSize: '12px' }}>
                    Try Again
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '12px 32px',
        position: 'relative', zIndex: 1,
      }}>
        <p style={{
          fontSize: '10px', color: 'var(--text-dim)', textAlign: 'center',
          fontFamily: 'var(--font-mono)', letterSpacing: '0.04em',
        }}>
          Detection Method: MM-BD (Wang et al., IEEE S&amp;P 2024) Â· Softmax Margin + Z-Score Normalization
        </p>
      </footer>
    </div>
  );
}
