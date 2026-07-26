import React, { useState, useRef, useEffect } from 'react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { Terminal } from 'lucide-react';

export const TerminalCLI: React.FC = () => {
  const { terminalHistory, addTerminalHistory, clearTerminalHistory } = usePortfolioStore();
  const [inputVal, setInputVal] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of console logs
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const runCmdString = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    addTerminalHistory({ text: `> ${trimmed}`, type: 'normal' });

    switch (trimmed) {
      case 'help':
        addTerminalHistory({ text: 'Available commands:', type: 'info' });
        addTerminalHistory({ text: '  about    - Show professional profile summary', type: 'normal' });
        addTerminalHistory({ text: '  skills   - List technical skills and frameworks', type: 'normal' });
        addTerminalHistory({ text: '  projects - View details of featured AI/ML projects', type: 'normal' });
        addTerminalHistory({ text: '  resume   - Download official PDF resume', type: 'normal' });
        addTerminalHistory({ text: '  contact  - Show Gmail and GitHub contacts', type: 'normal' });
        addTerminalHistory({ text: '  clear    - Clear console output', type: 'normal' });
        break;

      case 'about':
        addTerminalHistory({ text: 'NAVADDIP CHOWDARY - Applied AI/ML Student', type: 'info' });
        addTerminalHistory({ text: 'B.Tech CSE (AI) at Amrita Vishwa Vidyapeetham, Coimbatore (2023 - Present)', type: 'normal' });
        addTerminalHistory({ text: 'Profile: Building explainable, end-to-end AI systems across CV, NLP, and multimodal deep learning.', type: 'normal' });
        break;

      case 'skills':
        addTerminalHistory({ text: 'Technical Skills Matrix:', type: 'info' });
        addTerminalHistory({ text: '  Languages: Python, Java, C, C++, MATLAB, SQL', type: 'normal' });
        addTerminalHistory({ text: '  Frameworks: PyTorch, TensorFlow, Scikit-learn, OpenCV, Flask, Streamlit', type: 'normal' });
        addTerminalHistory({ text: '  Tools: Docker, Git, GitHub, Linux, MySQL, SQLite', type: 'normal' });
        break;

      case 'projects':
        addTerminalHistory({ text: 'Featured AI Projects:', type: 'info' });
        addTerminalHistory({ text: '  1. Grammar Error Detection & Correction (CFG & PDA)', type: 'normal' });
        addTerminalHistory({ text: '  2. Smart IoT Crop Yield Prediction (Random Forest, XGBoost, Flask)', type: 'normal' });
        addTerminalHistory({ text: '  3. Biomedical Image Analytics (CNN, OpenCV, FFT)', type: 'normal' });
        addTerminalHistory({ text: '  4. Smart Assistive Navigation Robot (Sensor Fusion, Audio Alerts)', type: 'normal' });
        addTerminalHistory({ text: '  5. Amrita Canteen Management System (Flask, MySQL)', type: 'normal' });
        addTerminalHistory({ text: '  6. MedAgent Multimodal AI (Upcoming Research)', type: 'normal' });
        break;

      case 'resume':
        addTerminalHistory({ text: 'Initiating resume download...', type: 'success' });
        addTerminalHistory({ text: 'Download Resume PDF', type: 'link', linkUrl: '/resume.pdf' });
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Navaddip_Chowdary_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        break;

      case 'contact':
        addTerminalHistory({ text: 'Direct Contacts:', type: 'info' });
        addTerminalHistory({ text: '  ✉️ Email: chowdarynavaddip@gmail.com', type: 'normal' });
        addTerminalHistory({ text: '  📱 Phone / WhatsApp: +91 9012636465', type: 'normal' });
        addTerminalHistory({ text: '  💻 GitHub: https://github.com/navaddip', type: 'normal' });
        addTerminalHistory({ text: '  🔗 LinkedIn: https://linkedin.com/in/navaddip', type: 'normal' });
        break;

      case 'clear':
        clearTerminalHistory();
        break;

      default:
        addTerminalHistory({ text: `Command not recognized: '${trimmed}'. Type 'help' for commands.`, type: 'error' });
        break;
    }
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    runCmdString(inputVal);
    setInputVal('');
  };

  return (
    <div className="glass-panel crt-terminal" style={{ maxWidth: '760px', width: '100%', display: 'flex', flexDirection: 'column', gap: '0.85rem', height: '370px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--electric-blue)', paddingBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Terminal className="blue-glow" size={20} />
          <span className="blue-glow" style={{ fontSize: '0.9rem', fontWeight: 600 }}>CRT AI Terminal</span>
        </div>
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {['help', 'skills', 'projects', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCmdString(cmd)}
              className="skill-tag"
              style={{
                fontSize: '0.7rem',
                padding: '0.15rem 0.45rem',
                background: 'rgba(0, 191, 255, 0.1)',
                border: '1px solid rgba(0, 191, 255, 0.3)',
                color: 'var(--electric-blue)',
                cursor: 'pointer',
              }}
            >
              &gt; {cmd}
            </button>
          ))}
        </div>
      </div>
      
      {/* Console log history */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
        {terminalHistory.map((line, i) => {
          let color = 'rgba(255,255,255,0.85)';
          if (line.type === 'success') color = 'var(--gold-accent)';
          if (line.type === 'error') color = '#f87171'; // Red
          if (line.type === 'info') color = 'var(--electric-blue)';
          
          if (line.type === 'link') {
            return (
              <div key={i} style={{ display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--electric-blue)' }}>&gt;</span>
                <a
                  href={line.linkUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'var(--gold-accent)', textDecoration: 'underline', cursor: 'pointer', pointerEvents: 'auto' }}
                >
                  {line.text}
                </a>
              </div>
            );
          }

          return (
            <div key={i} style={{ display: 'flex', gap: '0.5rem', color }}>
              <span>{line.text.startsWith('>') ? '' : '>'}</span>
              <span style={{ whiteSpace: 'pre-wrap' }}>{line.text}</span>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input row */}
      <form onSubmit={handleCommand} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem' }}>
        <span className="accent-text" style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>&gt;</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Type command..."
          autoFocus
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--white)',
            width: '100%',
            fontFamily: 'monospace',
            fontSize: '0.9rem',
            outline: 'none',
            pointerEvents: 'auto',
          }}
        />
      </form>
    </div>
  );
};
