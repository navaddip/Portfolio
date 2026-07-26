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
  Sparkles,
  Phone,
  ArrowUp,
} from 'lucide-react';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { TerminalCLI } from '../terminal/TerminalCLI';

const CONTACT_EMAIL = 'chowdarynavaddip@gmail.com';
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const card3DMotionProps = {
  initial: { opacity: 0, y: 40, rotateX: -12, scale: 0.94 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  style: { transformPerspective: 800, width: '100%', display: 'flex', justifyContent: 'inherit' },
};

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

      {/* Zone 1: About Me (Profile Details on Left, Dedicated Photo Card on Right) */}
      <div className="zone-section zone-section--center">
        <motion.div
          className="about-container"
          animate={{
            opacity: scrollProgress >= 0.02 ? 1 : 0,
            y: scrollProgress >= 0.02 ? 0 : 30,
            pointerEvents: scrollProgress >= 0.02 ? 'auto' : 'none',
          }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {/* Left Card: Profile Details */}
          <div className="glass-panel about-text-card">
            <div>
              <h2 className="display-title display-title--section" style={{ fontSize: '1.45rem' }}>
                Navaddip Chowdary
              </h2>
              <span className="accent-text text-label" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                Applied AI/ML Engineer
              </span>
            </div>

            <p className="text-body-sm" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
              Applied AI/ML student building explainable, end-to-end AI systems across computer vision, NLP, and
              multimodal deep learning. Experienced in taking projects from model design through deployment
              (Flask/Streamlit/Docker), with a formal-methods foundation.
            </p>

            <div style={{ display: 'flex', gap: '0.85rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
              <a
                href="/resume.pdf"
                download="Navaddip_Chowdary_Resume.pdf"
                className="btn-neon"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-base)', textDecoration: 'none', padding: '0.6rem 1.25rem' }}
              >
                <Download size={14} /> Resume PDF
              </a>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-base)', textDecoration: 'none', padding: '0.6rem 1.25rem' }}
              >
                <Github size={14} /> GitHub
              </a>
            </div>
          </div>

          {/* Right Card: Standalone Photo Card */}
          <div className="glass-panel about-photo-card">
            <img
              src="/profileimage.jpg"
              alt="Navaddip Chowdary"
              className="about-photo-card__img"
            />
            <div>
              <span className="blue-glow text-label" style={{ fontWeight: 700, fontSize: '0.85rem', display: 'block' }}>
                NAVADDIP CHOWDARY
              </span>
              <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                AI Researcher · B.Tech CSE (AI)
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 2: Core AI Research */}
      <div className="zone-section zone-section--left">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--md" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
              <Code className="blue-glow" size={24} />
              <div>
                <h2 className="display-title display-title--section" style={{ fontSize: '1.35rem' }}>Core AI Research</h2>
                <span className="blue-glow text-label" style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                  Multimodal Systems &amp; NLP
                </span>
              </div>
            </div>

            <p className="text-body-sm" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
              Currently designing an explainable multimodal medical AI system combining vision-language model
              fine-tuning, retrieval-augmented generation (RAG), and agentic reasoning. Focused on explainable
              inference layers and robust clinical domain adapting.
            </p>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={16} color="var(--gold-accent)" />
              <span className="text-body-sm" style={{ fontSize: '0.88rem' }}>Data Analytics Professional Certificate (Coursera)</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 3: Technical Skills */}
      <div className="zone-section zone-section--right">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Settings className="accent-text" size={24} />
              <h2 className="display-title display-title--section" style={{ fontSize: '1.35rem' }}>Technical Skills</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                  Programming Languages
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {['Python', 'Java', 'C', 'C++', 'MATLAB', 'SQL'].map((s) => (
                    <span key={s} className="skill-tag skill-tag--blue" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                  Frameworks &amp; Libraries
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {['TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Flask', 'Streamlit'].map((s) => (
                    <span key={s} className="skill-tag skill-tag--gold" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="blue-glow text-base-size" style={{ fontWeight: 700, marginBottom: '0.4rem', fontSize: '0.95rem' }}>
                  Databases &amp; Tools
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {['MySQL', 'SQLite', 'Git', 'GitHub', 'Docker', 'Linux'].map((s) => (
                    <span key={s} className="skill-tag skill-tag--purple" style={{ fontSize: '0.82rem', padding: '0.3rem 0.65rem' }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 4: Project 1 */}
      <div className="zone-section zone-section--left">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                Grammar Error Detection &amp; Correction
              </h2>
              <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600, fontSize: '0.85rem' }}>
                2025
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: Python, Context-Free Grammars (CFG), Pushdown Automata (PDA)
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              A formal-methods checking system that parses sentence syntactic structures to detect and isolate
              grammatical errors:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Designed a real-time checking system modeling English grammar rules via CFG.</li>
              <li>Implemented PDA simulations to localize structural errors in input sentences.</li>
              <li>Analyzed parsing accuracy and latency to ensure feasibility for real-time applications.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 5: Project 2 */}
      <div className="zone-section zone-section--right">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                Smart IoT Crop Yield Prediction
              </h2>
              <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600, fontSize: '0.85rem' }}>
                Feb 2025
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: Python, C++, Random Forest, XGBoost, Flask, Streamlit
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              An agricultural monitoring setup that leverages machine learning to forecast crop yield from live sensor
              feeds:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Engineered an IoT-driven system integrating sensor data to boost prediction accuracy by 18%.</li>
              <li>Architected a Flask API serving real-time predictions and alerts.</li>
              <li>Developed a Streamlit dashboard displaying historical graphs and future yield forecasts.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 6: Project 3 */}
      <div className="zone-section zone-section--left">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                Biomedical Image Analytics
              </h2>
              <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600, fontSize: '0.85rem' }}>
                Feb 2025
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: Python, OpenCV, TensorFlow, CNN, FFT
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              A medical analytics framework performing automated classification and segmenting of diseases in diagnostic
              scans:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Designed and trained a deep CNN achieving 92% validation accuracy on clinical datasets.</li>
              <li>Applied Fast Fourier Transform (FFT) preprocessing to increase structural model robustness.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Project 4: Smart Assistive Navigation Robot */}
      <div className="zone-section zone-section--right">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                Smart Assistive Navigation Robot
              </h2>
              <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600, fontSize: '0.85rem' }}>
                2025
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: Python, C++, Arduino, Sensor Fusion, Bluetooth HC-05, Audio Synthesis
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              An autonomous robotics system incorporating multi-sensor distance mapping, low-latency wireless direction control, and acoustic warnings:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Built sensor fusion processing combining ultrasonic and infrared distance mapping for spatial navigation.</li>
              <li>Implemented Bluetooth HC-05 wireless guidance protocols for continuous telemetry feedback.</li>
              <li>Designed dynamic audio alert synthesis providing real-time acoustic proximity warnings.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip/Smart-Assistive-Navigation-Robot-with-Sensor-Fusion-Audio-Alerts-Bluetooth-Guidance"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Project 5: Amrita Canteen Management */}
      <div className="zone-section zone-section--left">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                Amrita Canteen Management System
              </h2>
              <span className="text-label" style={{ color: 'var(--text-gray)', fontWeight: 600, fontSize: '0.85rem' }}>
                2025
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: Python, Flask, MySQL, Web Interface, Transaction API
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              A digital campus management system handling real-time order processing, inventory accounting, and food distribution queueing:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Architected relational SQL database schemas for student accounts, menu inventory, and orders.</li>
              <li>Engineered an order fulfillment pipeline significantly reducing cafeteria queue bottlenecking.</li>
              <li>Implemented administrative reporting dashboards for daily sales analytics and low-stock alerts.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip/amrita-canteen-management"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View on GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Upcoming Work: MedAgent */}
      <div className="zone-section zone-section--right">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', border: '1.5px solid var(--gold-accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={18} color="var(--gold-accent)" />
                <h2 className="blue-glow display-title--card" style={{ fontWeight: 700, margin: 0, fontSize: '1.25rem' }}>
                  MedAgent — Multimodal AI
                </h2>
              </div>
              <span className="skill-tag skill-tag--gold" style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                UPCOMING WORK
              </span>
            </div>
            <span className="text-label accent-text" style={{ display: 'block', fontSize: '0.85rem' }}>
              Technologies: PyTorch, Vision-Language Models (VLM), RAG, LangChain, Clinical AI
            </span>
            <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>
              An explainable multimodal medical AI system combining vision-language model fine-tuning, clinical literature retrieval, and agentic diagnostic reasoning:
            </p>
            <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
              <li>Fine-tuning open medical VLMs on multimodal diagnostic scans, radiology notes, and clinical records.</li>
              <li>Designing an explainable Chain-of-Thought (CoT) reasoning layer to cite medical literature transparently.</li>
              <li>Implementing containerized API endpoints for real-time low-latency clinical assistance.</li>
            </ul>
            <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-start' }}>
              <a
                href="https://github.com/navaddip/medagent"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: 'var(--text-xs)', textDecoration: 'none', padding: '0.5rem 1rem' }}
              >
                <Github size={14} /> View Project Repository
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 7: Education */}
      <div className="zone-section zone-section--right">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <GraduationCap className="accent-text" size={24} />
              <h2 className="display-title display-title--section" style={{ fontSize: '1.35rem' }}>Education</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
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
                <div key={school} style={{ borderLeft: '2.5px solid var(--gold-accent)', paddingLeft: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                    <h3 className="blue-glow text-md" style={{ fontWeight: 700, margin: 0, fontSize: '1rem' }}>
                      {school}
                    </h3>
                    <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.82rem' }}>
                      {period}
                    </span>
                  </div>
                  <p className="text-body-sm" style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.15rem', fontSize: '0.88rem' }}>
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 8: Leadership */}
      <div className="zone-section zone-section--left">
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Users className="accent-text" size={24} />
              <h2 className="display-title display-title--section" style={{ fontSize: '1.35rem' }}>Leadership</h2>
            </div>

            <div style={{ borderLeft: '2.5px solid var(--electric-blue)', paddingLeft: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.25rem' }}>
                <div>
                  <h3 className="blue-glow text-md" style={{ fontWeight: 700, margin: 0, fontSize: '1rem' }}>
                    AI Branch Coordinator
                  </h3>
                  <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.82rem' }}>
                    Amrita Vishwa Vidyapeetham
                  </span>
                </div>
                <span className="text-label accent-text" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                  2025
                </span>
              </div>

              <h4 className="text-body-sm" style={{ marginTop: '0.3rem', color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                Gokulastami 2025 Festival Organization
              </h4>

              <ul className="text-body-sm" style={{ paddingLeft: '1.2rem', marginTop: '0.45rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
                <li>Led a team of 40 volunteers, coordinating technical and cultural initiatives for 1000+ students.</li>
                <li>Improved student participation by 60% through structured outreach and planning.</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 9: Interactive Terminal CLI */}
      <div className="zone-section zone-section--right" style={{ pointerEvents: 'auto' }}>
        <motion.div {...card3DMotionProps}>
          <div style={{ width: '100%', maxWidth: 'min(760px, 90vw)' }}>
            <TerminalCLI />
          </div>
        </motion.div>
      </div>

      {/* Zone 10: Direct Contact & Feedback Node */}
      <div className="zone-section zone-section--left" style={{ pointerEvents: 'auto' }}>
        <motion.div {...card3DMotionProps}>
          <div className="glass-panel glass-panel--lg" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div>
              <h3 className="display-title display-title--section" style={{ fontSize: '1.35rem' }}>
                Contact &amp; Direct Channels
              </h3>
              <span className="accent-text text-label" style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                Reach out for AI/ML engineering, research collaborations, or technical inquiries.
              </span>
            </div>

            {/* Quick Contact Badges Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.65rem' }}>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.65rem 0.85rem',
                  textDecoration: 'none',
                  color: 'var(--white)',
                  fontSize: '0.85rem',
                }}
              >
                <Mail size={16} color="var(--electric-blue)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.72rem' }}>Gmail / Email</span>
                  <span style={{ fontWeight: 600, wordBreak: 'break-all' }}>{CONTACT_EMAIL}</span>
                </div>
              </a>

              <a
                href="tel:+919012636465"
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.65rem 0.85rem',
                  textDecoration: 'none',
                  color: 'var(--white)',
                  fontSize: '0.85rem',
                }}
              >
                <Phone size={16} color="var(--gold-accent)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.72rem' }}>Phone / Mobile</span>
                  <span style={{ fontWeight: 600 }}>+91 9012636465</span>
                </div>
              </a>

              <a
                href="https://github.com/navaddip"
                target="_blank"
                rel="noreferrer"
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.65rem 0.85rem',
                  textDecoration: 'none',
                  color: 'var(--white)',
                  fontSize: '0.85rem',
                }}
              >
                <Github size={16} color="var(--white)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.72rem' }}>GitHub Repos</span>
                  <span style={{ fontWeight: 600 }}>github.com/navaddip</span>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/navaddip"
                target="_blank"
                rel="noreferrer"
                className="glass-panel"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.65rem 0.85rem',
                  textDecoration: 'none',
                  color: 'var(--white)',
                  fontSize: '0.85rem',
                }}
              >
                <Linkedin size={16} color="var(--electric-blue)" />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span className="text-label" style={{ color: 'var(--text-gray)', fontSize: '0.72rem' }}>LinkedIn</span>
                  <span style={{ fontWeight: 600 }}>linkedin.com/in/navaddip</span>
                </div>
              </a>
            </div>

            {/* Feedback Form */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.85rem' }}>
              <h4 className="text-body-sm" style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--white)' }}>
                Send a Direct Message
              </h4>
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
                  placeholder="Your Message / Inquiries"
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
                  className="btn-neon feedback-form-btn"
                  disabled={formStatus === 'submitting'}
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
            </div>
          </div>
        </motion.div>
      </div>

      {/* Zone 11: Funny End Card & WhatsApp / Go to Top */}
      <div className="zone-section zone-section--center" style={{ pointerEvents: 'auto' }}>
        <motion.div {...card3DMotionProps}>
          <div
            className="glass-panel glass-panel--lg"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '1rem',
              maxWidth: 'min(640px, 92vw)',
              border: '2px solid var(--gold-accent)',
              boxShadow: '0 0 35px rgba(255, 215, 0, 0.3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
              <Sparkles size={24} color="var(--gold-accent)" />
              <h2 className="display-title display-title--section" style={{ fontSize: '1.4rem', margin: 0 }}>
                🎉 100% Explored!
              </h2>
            </div>

            <p className="text-body-sm" style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.92)' }}>
              Congratulations! You scrolled through my entire neural network! 🤖<br />
              You've officially seen all my AI research, projects, skills, and lab experiments.
            </p>

            <div className="accent-text text-label" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              Want to know more or build awesome AI systems together?
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '0.25rem' }}>
              <a
                href="https://wa.me/919012636465?text=Hi%20Navaddip,%20I%20saw%20your%20portfolio!"
                target="_blank"
                rel="noreferrer"
                className="btn-neon"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: 'var(--text-base)',
                  textDecoration: 'none',
                  padding: '0.65rem 1.35rem',
                  background: 'rgba(37, 211, 102, 0.15)',
                  borderColor: '#25D366',
                  color: '#25D366',
                  boxShadow: '0 0 14px rgba(37, 211, 102, 0.3)',
                }}
              >
                <MessageSquare size={16} /> WhatsApp: +91 9012636465
              </a>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="btn-neon"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: 'var(--text-base)',
                  padding: '0.65rem 1.35rem',
                  cursor: 'pointer',
                }}
              >
                <ArrowUp size={16} /> Go to Top 🚀
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
