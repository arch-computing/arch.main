import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './AntigravityHero.css';


const serviceLinks = [
  { label: 'Software Development', href: '/services/software-development' },
  { label: 'Custom AI Agents', href: '/services/aura-ai' },
  { label: 'Database ', href: '/services/Database' },
  { label: 'Design', href: '/services/Design' },
  { label: 'Web Development', href: '/services/web' },
];

const fullHeadline = 'Architecting intelligent digital ecosystems.';
const subtitleTerms = ['systems', 'platforms', 'architecture', 'infrastructure', 'governance'];


const waveLines = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  amplitude: 18 + index * 8,
  offset: index * 30,
  speed: 0.8 + index * 0.14,
  y: 120 + index * 36,
  delay: index * 0.2,
}));

export const AntigravityHero = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [subtitleTermIndex, setSubtitleTermIndex] = useState(0);

  useEffect(() => {
    const startTypingDelay = window.setTimeout(() => {
      let index = 0;
      const intervalId = window.setInterval(() => {
        index += 1;
        setTypedText(fullHeadline.slice(0, index));

        if (index >= fullHeadline.length) {
          window.clearInterval(intervalId);
          setIsTyping(false);
        }
      }, 42);

      return () => window.clearInterval(intervalId);
    }, 300);

    return () => window.clearTimeout(startTypingDelay);
  }, []);

  useEffect(() => {
    if (isTyping) return;

    const intervalId = window.setInterval(() => {
      setSubtitleTermIndex((currentIndex) => (currentIndex + 1) % subtitleTerms.length);
    }, 2400);

    return () => window.clearInterval(intervalId);
  }, [isTyping]);

  return (
    <section className="antigravity-hero">
      <div className="hero-visual" aria-hidden="true">
        <motion.div
          className="hero-glow"
          animate={{ opacity: [0.5, 0.9, 0.6], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.svg
          className="hero-wave-field"
          viewBox="0 0 1600 950"
          preserveAspectRatio="xMidYMid slice"
          animate={{ rotate: [0, 1.5, -1.5, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        >
          <defs>
            <linearGradient id="waveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
              <stop offset="30%" stopColor="rgba(255,210,160,0.95)" />
              <stop offset="70%" stopColor="rgba(255,175,118,0.9)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
            </linearGradient>
          </defs>

          {waveLines.map(({ id, amplitude, offset, speed, y, delay }) => {
            const path = Array.from({ length: 180 }, (_, x) => {
              const px = (x / 179) * 1600;
              const py = y + Math.sin((px + offset) / 72) * amplitude + Math.cos((px + offset) / 154) * 26;
              return `${x === 0 ? 'M' : 'L'} ${px} ${py}`;
            }).join(' ');

            return (
              <motion.path
                key={id}
                d={path}
                fill="none"
                stroke="url(#waveStroke)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="1 16"
                initial={{ opacity: 0.1, y: 10 }}
                animate={{
                  opacity: [0.12, 0.95, 0.28],
                  y: [0, 8, -10],
                  x: [0, 18, -12],
                  pathLength: [0.5, 1, 0.75],
                }}
                transition={{
                  duration: 10 + speed * 2,
                  delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </motion.svg>
      </div>

      <div className="hero-content">
        <nav className="hero-nav" aria-label="Primary navigation">
          {serviceLinks.map(({ label, href }) => (
            <Link key={label} to={href} className="hero-nav-item">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hero-divider" aria-hidden="true" />

        <h1 className="hero-headline" aria-live="polite">
          {typedText}
          {isTyping && <span className="typing-cursor" aria-hidden="true" />}
        </h1>

        {!isTyping && (
          <>
            <p className="hero-subtitle hero-subtitle-reveal">
              From tangled to handled.  We build {' '}
              <span key={subtitleTermIndex} className="hero-subtitle-term">
                {subtitleTerms[subtitleTermIndex]}
              </span>
              .<br />
               around your worflows.
            </p>

            <div className="hero-actions hero-actions-reveal">
              <button onClick={() => navigate('/contact')} className="hero-cta primary">
                <span>Talk to our team</span>
              </button>

              <button onClick={() => navigate('/capabilities')} className="hero-cta secondary">
                <span className="play-indicator" aria-hidden="true">
                  <Play size={14} fill="currentColor" />
                </span>
                <span>See Capabilities</span>
              </button>
            </div>

           
          </>
        )}
      </div>
    </section>
  );
};

