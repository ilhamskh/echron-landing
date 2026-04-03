"use client";

import { useReveal } from "./useReveal";
import styles from "./Solution.module.css";

const MODULES = [
  {
    title: "Smart Field Nodes",
    desc: "Ruggedized, solar-powered sensors that capture soil moisture, pH, temperature, and more — designed for harsh field conditions.",
    icon: "⬡",
    color: "green",
  },
  {
    title: "Mesh Communication",
    desc: "Low-power mesh protocol enables node-to-node relay across entire fields — no Wi-Fi, no cellular required.",
    icon: "◇",
    color: "cyan",
  },
  {
    title: "Offline Gateway",
    desc: "Local gateway aggregates and syncs data when connectivity is available. Full operation even when completely offline.",
    icon: "⬢",
    color: "green",
  },
  {
    title: "AI Anomaly Engine",
    desc: "On-device and cloud-based AI detects soil anomalies, predicts irrigation needs, and explains every recommendation.",
    icon: "◎",
    color: "amber",
  },
  {
    title: "Farmer Dashboard",
    desc: "Intuitive, mobile-first interface showing field health, alerts, and actionable insights — designed for any literacy level.",
    icon: "▣",
    color: "green",
  },
  {
    title: "Enterprise API Layer",
    desc: "RESTful APIs for enterprise integration, government dashboards, and third-party analytics platforms.",
    icon: "⟐",
    color: "cyan",
  },
];

const FLOW_STEPS = [
  "Sensor Node",
  "Mesh Network",
  "Gateway",
  "Cloud / AI",
  "Dashboard / Alerts",
];

export default function Solution() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="solution" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">THE SOLUTION</div>
          <h2 className={`headline-lg font-serif ${styles.headline}`}>
            Soil Intelligence, Rebuilt for the{" "}
            <span className={styles.accent}>Real World.</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "16px" }}>
            ECHRON is an end-to-end platform — from sensor to insight — engineered for farms
            that existing solutions have failed to reach.
          </p>
        </div>

        {/* Architecture flow */}
        <div className={styles.flow}>
          {FLOW_STEPS.map((step, i) => (
            <div key={step} className={styles.flowStep}>
              <div className={styles.flowNode}>
                <span className={`${styles.flowNodeLabel} font-mono`}>{step}</span>
              </div>
              {i < FLOW_STEPS.length - 1 && (
                <div className={styles.flowArrow}>
                  <svg width="32" height="12" viewBox="0 0 32 12" fill="none">
                    <path d="M0 6h28M24 2l4 4-4 4" stroke="#00ff88" strokeWidth="1" opacity="0.5"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Module grid */}
        <div className={styles.grid}>
          {MODULES.map((mod, i) => (
            <div
              key={mod.title}
              className={`${styles.card} glass-card`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={`${styles.cardIcon} ${styles[`icon_${mod.color}`]}`}>
                {mod.icon}
              </div>
              <h3 className={styles.cardTitle}>{mod.title}</h3>
              <p className={styles.cardDesc}>{mod.desc}</p>
            </div>
          ))}
        </div>

        {/* Key differentiators */}
        <div className={styles.highlights}>
          {[
            "Fully operational offline",
            "Syncs when reachable",
            "Field-serviceable design",
            "Low-cost deployment",
            "Explainable recommendations",
          ].map((h) => (
            <span key={h} className={styles.highlightPill}>
              <span className={styles.checkmark}>✓</span>
              {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
