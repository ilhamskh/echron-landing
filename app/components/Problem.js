"use client";

import { useReveal } from "./useReveal";
import AnimatedCounter from "./AnimatedCounter";
import styles from "./Problem.module.css";

const PROBLEMS = [
  {
    stat: "70",
    suffix: "%",
    label: "of freshwater",
    description:
      "Agriculture consumes 70% of the world's freshwater — and much of it is wasted through guesswork, not data.",
    source: "UN Water / FAO",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4C16 4 6 14 6 20a10 10 0 0020 0C26 14 16 4 16 4z" stroke="#00ff88" strokeWidth="1.5" fill="none"/>
        <path d="M12 22a4 4 0 008 0" stroke="#00ff88" strokeWidth="1" opacity="0.5"/>
      </svg>
    ),
  },
  {
    stat: "3",
    suffix: "B+",
    label: "people offline",
    description:
      "Billions live in connectivity dead zones. Most farmland on earth lacks reliable internet — making cloud-first platforms useless.",
    source: "ITU / World Bank",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="#00e5cc" strokeWidth="1.5" fill="none"/>
        <path d="M16 4a12 12 0 000 24" stroke="#00e5cc" strokeWidth="1" strokeDasharray="3 3"/>
        <line x1="4" y1="16" x2="28" y2="16" stroke="#00e5cc" strokeWidth="0.5" opacity="0.5"/>
        <line x1="4" y1="11" x2="28" y2="11" stroke="#00e5cc" strokeWidth="0.5" opacity="0.3"/>
        <line x1="4" y1="21" x2="28" y2="21" stroke="#00e5cc" strokeWidth="0.5" opacity="0.3"/>
      </svg>
    ),
  },
  {
    stat: "40",
    suffix: "%",
    label: "crop loss risk",
    description:
      "Poor soil decisions lead to massive crop loss — because insights arrive too late, or never at all. Farmers need real-time field intelligence.",
    source: "FAO / CGIAR",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 28L16 6l8 22" stroke="#f5a623" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
        <line x1="10" y1="22" x2="22" y2="22" stroke="#f5a623" strokeWidth="1" opacity="0.5"/>
        <circle cx="16" cy="16" r="2" fill="#f5a623" fillOpacity="0.3"/>
      </svg>
    ),
  },
];

export default function Problem() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="problem" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className={`eyebrow eyebrow-center font-mono ${styles.eyebrow}`}>THE PROBLEM</div>
          <h2 className={`headline-lg font-serif ${styles.headline}`}>
            Farmers Are Flying <span className={styles.accent}>Blind.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {PROBLEMS.map((p, i) => (
            <div
              key={i}
              className={`${styles.card} glass-card`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.cardIcon}>{p.icon}</div>
              <div className={styles.cardStat}>
                <span className="stat-number">
                  <AnimatedCounter end={p.stat} suffix={p.suffix} />
                </span>
                <span className={styles.cardStatLabel}>{p.label}</span>
              </div>
              <p className={styles.cardDesc}>{p.description}</p>
              <span className={`${styles.cardSource} font-mono`}>{p.source}</span>
            </div>
          ))}
        </div>

        <div className={styles.quote}>
          <div className={styles.quoteLine} />
          <blockquote className={styles.quoteText}>
            &ldquo;The tools to fix agriculture already exist. They just never reached the people who need them most.&rdquo;
          </blockquote>
          <div className={styles.quoteLine} />
        </div>
      </div>
    </section>
  );
}
