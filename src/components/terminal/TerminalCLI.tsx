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

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    // Log the user's typed command
    addTerminalHistory({ text: `> ${inputVal}`, type: 'normal' });
    setInputVal('');

    switch (cmd) {
      case 'help':
        addTerminalHistory({ text: 'Available commands:', type: 'info' });
        addTerminalHistory({ text: '  about    - Show professional profile summary', type: 'normal' });
        addTerminalHistory({ text: '  skills   - List technical skills and frameworks', type: 'normal' });
        addTerminalHistory({ text: '  projects - View details of featured AI/ML projects', type: 'normal' });
        addTerminalHistory({ text: '  resume   - Download official PDF resume', type: 'normal' });
        addTerminalHistory({ text: '  contact  - Show Gmail, phone and GitHub contacts', type: 'normal' });
        addTerminalHistory({ text: '  clear    - Clear console output', type: 'normal' });
        break;

      case 'about':
        addTerminalHistory({ text: 'NAVADDIP CHOWDARY - Applied AI/ML Student', type: 'info' });
        addTerminalHistory({ text: 'B.Tech in Computer Science and Engineering (AI) at Amrita Vishwa Vidyapeetham, Coimbatore (Aug 2023 - Present) - CGPA: 6.2', type: 'normal' });
        addTerminalHistory({ text: 'Profile: Building explainable, end-to-end AI systems across computer vision, NLP, and multimodal deep learning.', type: 'normal' });
        addTerminalHistory({ text: 'Leadership: AI Branch Coordinator, Gokulastami 2025 (led team of 40 volunteers, organizing technical initiatives for 1000+ students)', type: 'normal' });
        break;

      case 'skills':
        addTerminalHistory({ text: 'Technical Skills Matrix:', type: 'info' });
        addTerminalHistory({ text: '  Languages: Java, C, C++, Python, MATLAB, SQL', type: 'normal' });
        addTerminalHistory({ text: '  Frameworks: TensorFlow, PyTorch, Scikit-learn, OpenCV, Flask, Streamlit', type: 'normal' });
        addTerminalHistory({ text: '  Databases: MySQL, SQLite', type: 'normal' });
        addTerminalHistory({ text: '  Dev Tools: Git, GitHub, Docker (Basics), Linux, VS Code', type: 'normal' });
        break;

      case 'projects':
        addTerminalHistory({ text: 'Featured Projects:', type: 'info' });
        addTerminalHistory({ text: '  1. Real-Time Grammar Error Detection & Correction (CFG & PDA)', type: 'normal' });
        addTerminalHistory({ text: '  2. Smart IoT-Based Crop Yield Prediction (Random Forest, XGBoost, Flask API)', type: 'normal' });
        addTerminalHistory({ text: '  3. Biomedical Image Analytics for Disease Detection (CNN, OpenCV, FFT)', type: 'normal' });
        addTerminalHistory({ text: 'Scroll up to view the Projects pedestals inside the spatial AI lab!', type: 'success' });
        break;

      case 'resume':
        addTerminalHistory({ text: 'Initiating resume download...', type: 'success' });
        addTerminalHistory({ text: 'Download Resume PDF', type: 'link', linkUrl: '/resume.pdf' });
        
        // Auto trigger download
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Navaddip_Chowdary_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        break;

      case 'contact':
        addTerminalHistory({ text: 'Contact Details (Click to connect):', type: 'info' });
        addTerminalHistory({ text: '📧 Email: chowdarynavaddip@gmail.com', type: 'link', linkUrl: 'mailto:chowdarynavaddip@gmail.com' });
        addTerminalHistory({ text: '📞 Phone: +91 9012636465', type: 'link', linkUrl: 'tel:9012636465' });
        addTerminalHistory({ text: '🌐 GitHub: github.com/navaddip', type: 'link', linkUrl: 'https://github.com/navaddip' });
        addTerminalHistory({ text: '🔗 LinkedIn: linkedin.com/in/navaddip', type: 'link', linkUrl: 'https://linkedin.com/in/navaddip' });
        break;

      case 'github':
        addTerminalHistory({ text: 'Opening GitHub profile...', type: 'success' });
        window.open('https://github.com/navaddip', '_blank');
        break;

      case 'clear':
        clearTerminalHistory();
        break;

      default:
        addTerminalHistory({ text: `Command not found: "${cmd}". Type "help" for a list of available commands.`, type: 'error' });
    }
  };

  return (
    <div className="glass-panel crt-terminal" style={{ maxWidth: '650px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', height: '350px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--electric-blue)', paddingBottom: '0.5rem' }}>
        <Terminal className="blue-glow" size={20} />
        <span className="blue-glow" style={{ fontSize: '0.9rem', fontWeight: 600 }}>CRT AI Terminal</span>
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
