import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  ChevronDown,
  Download,
  Github,
  Mail,
  Linkedin,
  Award,
  GraduationCap,
  Users,
  Settings,
  MessageSquare,
  Send,
} from 'lucide-react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { TerminalCLI } from '../terminal/TerminalCLI';

const CONTACT_EMAIL = 'chowdarynavaddip@gmail.com';
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

const ZONE1_THRESHOLD = 0.03;
const ZONE1_VISIBLE = 0.05;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export const PortfolioOverlay: React.FC = () => {
  const { scrollProgress } = usePortfolioStore();
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formError, setFormError] = useState('');

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackMsg.trim()) return;

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio Feedback from ${feedbackName || 'Anonymous Visitor'}`);
      const body = encodeURIComponent(
        `Hello Navaddip,\n\nMessage from ${feedbackName || 'Anonymous'}:\n\n${feedbackMsg}`
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      return;
    }

    setFormStatus('submitting');
    setFormError('');

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: feedbackName || 'Anonymous Visitor',
          message: feedbackMsg,
          _replyto: feedbackName ? undefined : CONTACT_EMAIL,
          _subject: `Portfolio Feedback from ${feedbackName || 'Anonymous Visitor'}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setFormStatus('success');
      setFeedbackName('');
      setFeedbackMsg('');
    } catch {
      setFormStatus('error');
      setFormError('Could not send message. Please email directly or try again.');
    }
  };

  return (
    <div className="scroll-container">
      {/* Zone 0: Minimal landing */}
      <div className="zone-section zone-section--left">
        <motion.div
          className="zone-landing"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h1 className="display-title display-title--hero">Navaddip Chowdary</h1>
          <p className="zone-landing__role">Applied AI/ML Engineer</p>
          <p className="zone-landing__detail">
            Building explainable AI systems across vision, language, and automation.
          </p>
          <p className="zone-landing__detail">Coimbatore, India · B.Tech CSE (AI)</p>

          <motion.div
            className="scroll-hint"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          >
            <span>Scroll to explore</span>
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </div>

      {/* Zone 1: About Me */}
      {scrollProgress > ZONE1_THRESHOLD && (
        <motion.div
          className="zone-section zone-section--right"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: scrollProgress > ZONE1_VISIBLE ? 1 : 0, y: scrollProgress > ZONE1_VISIBLE ? 0 : 40 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="glass-panel glass-panel--sm" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
              <img
                src="/profileimage.jpg"
                alt="Navaddip Chowdary"
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '8px',
                  objectFit: 'cover',
                  border: '2px solid var(--gold-accent)',
                  boxShadow: '0 0 12px rgba(255, 215, 0, 0.3)',
                }}
              />
              <div>
                <h2 className="display-title display-title--section">Navaddip Chowdary</h2>
                <span className="accent-text text-label" style={{ fontWeight: 600 }}>
                  Applied AI/ML Engineer
                </span>
              </div>
            </div>

            <p className="text-body-sm">
              Applied AI/ML student building explainable, end-to-end AI systems across computer vision, NLP, and
              multimodal deep learning. Experienced in taking projects from model design through deployment
              (Flask/Streamlit/Docker), with a formal-methods foundation.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem', flexWrap: 'wrap' }}>
              <a
                href="/resume.pdf"
                download="Navaddip_Chowdary_Resume.pdf"
                className="btn-neon"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: 'var(--text-xs)', textDecoration: 'none' }}
              >
                <Download size={13} /> Resume PDF
              </a>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: 'var(--text-xs)', textDecoration: 'none' }}
              >
                <Github size={13} /> GitHub
              </a>
            </div>
          </div>
        </motion.div>
      )}

      {/* Zone 2: Core AI Research */}
      <div className="zone-section zone-section--left">
        <div className="glass-panel glass-panel--sm" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <Code className="blue-glow" size={20} />
            <div>
              <h2 className="display-title display-title--section">Core AI Research</h2>
              <span className="blue-glow text-label" style={{ fontWeight: 600 }}>
                Multimodal Systems &amp; NLP
              </span>
            </div>
          </div>

          <p className="text-body-sm">
            Currently designing an explainable multimodal medical AI system combining vision-language model
            fine-tuning, retrieval-augmented generation (RAG), and agentic reasoning. Focused on explainable
            inference layers and robust clinical domain adapting.
          </p>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Award size={14} color="var(--gold-accent)" />
            <span className="text-body-sm">Data Analytics Professional Certificate (Coursera)</span>
          </div>
        </div>
      </div>

      {/* Zone 3: Technical Skills */}
      <div className="zone-section zone-section--right">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Settings className="accent-text" size={20} />
            <h2 className="display-title display-title--section">Technical Skills</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
                Programming Languages
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {['Python', 'Java', 'C', 'C++', 'MATLAB', 'SQL'].map((s) => (
                  <span key={s} className="skill-tag skill-tag--blue">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
                Frameworks &amp; Libraries
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Flask', 'Streamlit'].map((s) => (
                  <span key={s} className="skill-tag skill-tag--gold">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.3rem' }}>
                Databases &amp; Tools
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                {['MySQL', 'SQLite', 'Git', 'GitHub', 'Docker', 'Linux'].map((s) => (
                  <span key={s} className="skill-tag skill-tag--purple">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Zone 4: Project 1 */}
      <div className="zone-section zone-section--left">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0 }}>
              Grammar Error Detection &amp; Correction
            </h2>
            <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600 }}>
              2025
            </span>
          </div>
          <span className="text-label accent-text" style={{ display: 'block' }}>
            Technologies: Python, Context-Free Grammars (CFG), Pushdown Automata (PDA)
          </span>
          <p className="text-muted" style={{ margin: 0 }}>
            A formal-methods checking system that parses sentence syntactic structures to detect and isolate
            grammatical errors:
          </p>
          <ul className="text-body-sm" style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li>Designed a real-time checking system modeling English grammar rules via CFG.</li>
            <li>Implemented PDA simulations to localize structural errors in input sentences.</li>
            <li>Analyzed parsing accuracy and latency to ensure feasibility for real-time applications.</li>
          </ul>
        </div>
      </div>

      {/* Zone 5: Project 2 */}
      <div className="zone-section zone-section--right">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0 }}>
              Smart IoT Crop Yield Prediction
            </h2>
            <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600 }}>
              Feb 2025
            </span>
          </div>
          <span className="text-label accent-text" style={{ display: 'block' }}>
            Technologies: Python, C++, Random Forest, XGBoost, Flask, Streamlit
          </span>
          <p className="text-muted" style={{ margin: 0 }}>
            An agricultural monitoring setup that leverages machine learning to forecast crop yield from live sensor
            feeds:
          </p>
          <ul className="text-body-sm" style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li>Engineered an IoT-driven system integrating sensor data to boost prediction accuracy by 18%.</li>
            <li>Architected a Flask API serving real-time predictions and alerts.</li>
            <li>Developed a Streamlit dashboard displaying historical graphs and future yield forecasts.</li>
          </ul>
        </div>
      </div>

      {/* Zone 6: Project 3 */}
      <div className="zone-section zone-section--left">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0 }}>
              Biomedical Image Analytics
            </h2>
            <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600 }}>
              Feb 2025
            </span>
          </div>
          <span className="text-label accent-text" style={{ display: 'block' }}>
            Technologies: Python, OpenCV, TensorFlow, CNN, FFT
          </span>
          <p className="text-muted" style={{ margin: 0 }}>
            A medical analytics framework performing automated classification and segmenting of diseases in diagnostic
            scans:
          </p>
          <ul className="text-body-sm" style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li>Designed and trained a deep CNN achieving 92% validation accuracy on clinical datasets.</li>
            <li>Applied Fast Fourier Transform (FFT) preprocessing to increase structural model robustness.</li>
          </ul>
        </div>
      </div>

      {/* Zone 7: Education */}
      <div className="zone-section zone-section--right">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GraduationCap className="accent-text" size={22} />
            <h2 className="display-title display-title--section">Education</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              {
                school: 'Amrita Vishwa Vidyapeetham',
                period: '2023 - Present',
                detail: 'Coimbatore, India — B.Tech in CSE (AI) — CGPA: 6.2',
              },
              {
                school: 'Sri Chaitanya Junior College',
                period: '2021 - 2023',
                detail: 'Tirupati, India — Intermediate (MPC) — Percentage: 84%',
              },
              {
                school: 'ST. Mary EM High School',
                period: '2020 - 2021',
                detail: 'Bangarupalyam, India — High School — Percentage: 94%',
              },
            ].map(({ school, period, detail }) => (
              <div key={school} style={{ borderLeft: '2px solid var(--gold-accent)', paddingLeft: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                  <h3 className="blue-glow text-md" style={{ fontWeight: 700, margin: 0 }}>
                    {school}
                  </h3>
                  <span className="text-label" style={{ color: 'var(--text-gray)' }}>
                    {period}
                  </span>
                </div>
                <p className="text-body-sm" style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.1rem' }}>
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Zone 8: Leadership */}
      <div className="zone-section zone-section--left">
        <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users className="accent-text" size={22} />
            <h2 className="display-title display-title--section">Leadership</h2>
          </div>

          <div style={{ borderLeft: '2px solid var(--electric-blue)', paddingLeft: '0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
              <div>
                <h3 className="blue-glow text-md" style={{ fontWeight: 700, margin: 0 }}>
                  AI Branch Coordinator
                </h3>
                <span className="text-label" style={{ color: 'var(--text-gray)' }}>
                  Amrita Vishwa Vidyapeetham
                </span>
              </div>
              <span className="text-label accent-text" style={{ fontWeight: 700 }}>
                2025
              </span>
            </div>

            <h4 className="text-body-sm" style={{ marginTop: '0.25rem', color: 'rgba(255,255,255,0.9)' }}>
              Gokulastami 2025 Festival Organization
            </h4>

            <ul className="text-body-sm" style={{ paddingLeft: '1.1rem', marginTop: '0.4rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li>Led a team of 40 volunteers, coordinating technical and cultural initiatives for 1000+ students.</li>
              <li>Improved student participation by 60% through structured outreach and planning.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Zone 9: Contact */}
      <div className="zone-section zone-section--center" style={{ pointerEvents: 'auto' }}>
        <div className="contact-row">
          <div className="contact-row__terminal">
            <TerminalCLI />
          </div>

          <div className="glass-panel contact-row__form" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <h3 className="display-title display-title--section">Direct Feedback Node</h3>
              <span className="accent-text text-label" style={{ fontWeight: 700 }}>
                {FORMSPREE_ID
                  ? 'Messages are sent securely to my inbox'
                  : 'Opens your email client to compose a message'}
              </span>
            </div>

            <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <input
                type="text"
                placeholder="Your Name"
                value={feedbackName}
                onChange={(e) => setFeedbackName(e.target.value)}
                style={{
                  padding: '0.55rem',
                  background: 'rgba(5, 8, 22, 0.7)',
                  border: '1.5px solid var(--glass-border)',
                  borderRadius: '5px',
                  color: 'var(--white)',
                  fontSize: 'var(--text-base)',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                }}
              />
              <textarea
                placeholder="Your Feedback / Message"
                required
                rows={3}
                value={feedbackMsg}
                onChange={(e) => setFeedbackMsg(e.target.value)}
                style={{
                  padding: '0.55rem',
                  background: 'rgba(5, 8, 22, 0.7)',
                  border: '1.5px solid var(--glass-border)',
                  borderRadius: '5px',
                  color: 'var(--white)',
                  fontSize: 'var(--text-base)',
                  fontFamily: 'var(--font-body)',
                  outline: 'none',
                  resize: 'none',
                }}
              />

              {formStatus === 'success' && (
                <p className="form-status form-status--success">Message sent successfully. Thank you!</p>
              )}
              {formStatus === 'error' && <p className="form-status form-status--error">{formError}</p>}

              <button
                type="submit"
                className="btn-neon"
                disabled={formStatus === 'submitting'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  fontSize: 'var(--text-base)',
                  width: '100%',
                }}
              >
                {FORMSPREE_ID ? (
                  <>
                    <Send size={14} /> {formStatus === 'submitting' ? 'Sending…' : 'Send Message'}
                  </>
                ) : (
                  <>
                    <MessageSquare size={14} /> Open in Email App
                  </>
                )}
              </button>
            </form>

            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '0.6rem',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                fontSize: 'var(--text-xs)',
              }}
            >
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ color: 'var(--electric-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <Mail size={12} /> Email
              </a>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--white)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <Github size={12} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/navaddip"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--electric-blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <Linkedin size={12} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
