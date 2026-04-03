"use client";

import { useReveal } from "./useReveal";
import styles from "./HowItWorks.module.css";

const STEPS = [
  {
    number: "01",
    title: "Capture",
    desc: "Field nodes continuously measure soil moisture, pH, temperature, conductivity, and ambient conditions.",
    pill: "SENSOR LAYER",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="4" stroke="#00ff88" strokeWidth="1.5"/>
        <circle cx="14" cy="14" r="10" stroke="#00ff88" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.4"/>
        <line x1="14" y1="2" x2="14" y2="6" stroke="#00ff88" strokeWidth="0.8" opacity="0.5"/>
        <line x1="14" y1="22" x2="14" y2="26" stroke="#00ff88" strokeWidth="0.8" opacity="0.5"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Relay",
    desc: "Mesh nodes relay data across the field using low-power protocols — no Wi-Fi or cellular tower needed.",
    pill: "MESH NETWORK",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="7" cy="14" r="3" stroke="#00e5cc" strokeWidth="1"/>
        <circle cx="21" cy="7" r="3" stroke="#00e5cc" strokeWidth="1"/>
        <circle cx="21" cy="21" r="3" stroke="#00e5cc" strokeWidth="1"/>
        <line x1="10" y1="13" x2="18" y2="8" stroke="#00e5cc" strokeWidth="0.5" opacity="0.5"/>
        <line x1="10" y1="15" x2="18" y2="20" stroke="#00e5cc" strokeWidth="0.5" opacity="0.5"/>
        <line x1="21" y1="10" x2="21" y2="18" stroke="#00e5cc" strokeWidth="0.5" opacity="0.5"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Sync",
    desc: "The local gateway aggregates field data, stores it offline, and synchronizes when connectivity becomes available.",
    pill: "GATEWAY",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="6" y="8" width="16" height="12" rx="3" stroke="#00ff88" strokeWidth="1.2" fill="none"/>
        <line x1="14" y1="2" x2="14" y2="8" stroke="#00ff88" strokeWidth="0.8" opacity="0.5"/>
        <circle cx="14" cy="2" r="1.5" fill="#00ff88" fillOpacity="0.3" stroke="#00ff88" strokeWidth="0.5"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Analyze",
    desc: "AI engine processes soil trends, detects anomalies, and generates explainable predictions — not black-box outputs.",
    pill: "AI ENGINE",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 20L9 12L14 16L19 8L24 14" stroke="#f5a623" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
        <circle cx="14" cy="16" r="2" fill="#f5a623" fillOpacity="0.3" stroke="#f5a623" strokeWidth="0.5"/>
      </svg>
    ),
  },
  {
    number: "05",
    title: "Act",
    desc: "Farmers and operators receive actionable alerts with clear explanations — via SMS, app, or dashboard notification.",
    pill: "ALERTS",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L5 24h18L14 4z" stroke="#00ff88" strokeWidth="1.2" fill="none" strokeLinejoin="round"/>
        <line x1="14" y1="12" x2="14" y2="17" stroke="#00ff88" strokeWidth="1.2"/>
        <circle cx="14" cy="20" r="1" fill="#00ff88"/>
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="how-it-works" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">HOW IT WORKS</div>
          <h2 className="headline-lg font-serif">
            From Soil to Insight —{" "}
            <span className={styles.accent}>in Under 15 Seconds.</span>
          </h2>
        </div>

        <div className={styles.timeline}>
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className={styles.step}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className={styles.stepLeft}>
                <div className={styles.stepIcon}>{step.icon}</div>
                {i < STEPS.length - 1 && <div className={styles.stepLine} />}
              </div>
              <div className={styles.stepContent}>
                <div className={styles.stepHeader}>
                  <span className={`${styles.stepNumber} font-mono`}>{step.number}</span>
                  <span className={`${styles.stepPill} font-mono`}>{step.pill}</span>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
