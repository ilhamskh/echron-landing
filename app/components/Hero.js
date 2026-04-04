"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

const BADGES = [
  { label: "AgTech", color: "green" },
  { label: "Offline Mesh Network", color: "cyan" },
  { label: "Solar-Powered", color: "amber" },
  { label: "Explainable AI", color: "green" },
  { label: "Azerbaijan Pilot", color: "amber" },
];

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (el) {
      el.classList.add(styles.loaded);
    }
  }, []);

  return (
    <section className={styles.hero} ref={sectionRef} id="hero">
      {/* Background layers */}
      <div className={styles.bgImage} />
      <div className={styles.bgGradient} />
      <div className={styles.gridOverlay} />
      <div className={styles.particles} />

      <div className={`${styles.content} container`}>
        <div className={styles.left}>
          <div className={`${styles.eyebrow} font-mono`}>
            <span className={styles.eyebrowDot} />
            ECHRON — SOIL INTELLIGENCE PLATFORM
          </div>

          <h1 className={`${styles.headline} font-serif`}>
            The Field Has
            <br />
            Been <span className={styles.headlineAccent}>Waiting.</span>
          </h1>

          <p className={styles.subheadline}>
            Precision soil intelligence for every farm on earth —{" "}
            <span className={styles.highlight}>not just the ones with Wi-Fi.</span>
          </p>

          <p className={styles.supporting}>
            Low-cost. Mesh-connected. Explainable AI. Built for the field.
          </p>

          <div className={styles.ctas}>
            <a href="mailto:ilham.suleymanov@kyocoda.com" className="btn-primary" id="hero-cta-primary">
              Book Investor Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#how-it-works" className="btn-secondary" id="hero-cta-secondary">
              See How It Works
            </a>
          </div>

          <div className={styles.badges}>
            {BADGES.map((badge, i) => (
              <span
                key={badge.label}
                className={`${styles.badge} ${styles[`badge_${badge.color}`]}`}
                style={{ animationDelay: `${0.8 + i * 0.1}s` }}
              >
                <span className={styles.badgeDot} />
                {badge.label}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.visualContainer}>
            {/* Glowing concentric rings */}
            <div className={styles.ring} style={{ "--ring-size": "320px", "--ring-delay": "0s" }} />
            <div className={styles.ring} style={{ "--ring-size": "240px", "--ring-delay": "0.5s" }} />
            <div className={styles.ring} style={{ "--ring-size": "160px", "--ring-delay": "1s" }} />

            {/* Floating data cards */}
            <div className={`${styles.floatCard} ${styles.floatCard1}`}>
              <span className={`${styles.floatLabel} font-mono`}>SOIL MOISTURE</span>
              <span className={styles.floatValue}>34.2%</span>
              <span className={styles.floatStatus}>● OPTIMAL</span>
            </div>

            <div className={`${styles.floatCard} ${styles.floatCard2}`}>
              <span className={`${styles.floatLabel} font-mono`}>pH LEVEL</span>
              <span className={styles.floatValue}>6.8</span>
              <span className={styles.floatStatus}>● BALANCED</span>
            </div>

            <div className={`${styles.floatCard} ${styles.floatCard3}`}>
              <span className={`${styles.floatLabel} font-mono`}>MESH NODES</span>
              <span className={styles.floatValue}>24</span>
              <span className={styles.floatStatusCyan}>● CONNECTED</span>
            </div>

            {/* Center sensor icon */}
            <div className={styles.sensorCore}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className={styles.sensorIcon}>
                <circle cx="24" cy="24" r="6" fill="#00ff88" fillOpacity="0.3" stroke="#00ff88" strokeWidth="1.5"/>
                <circle cx="24" cy="24" r="14" stroke="#00ff88" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5"/>
                <circle cx="24" cy="24" r="22" stroke="#00e5cc" strokeWidth="0.3" strokeDasharray="5 5" opacity="0.3"/>
                <line x1="24" y1="4" x2="24" y2="10" stroke="#00ff88" strokeWidth="0.5" opacity="0.4"/>
                <line x1="24" y1="38" x2="24" y2="44" stroke="#00ff88" strokeWidth="0.5" opacity="0.4"/>
                <line x1="4" y1="24" x2="10" y2="24" stroke="#00ff88" strokeWidth="0.5" opacity="0.4"/>
                <line x1="38" y1="24" x2="44" y2="24" stroke="#00ff88" strokeWidth="0.5" opacity="0.4"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span className={`${styles.scrollLabel} font-mono`}>SCROLL</span>
      </div>
    </section>
  );
}
