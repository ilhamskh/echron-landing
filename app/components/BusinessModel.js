"use client";

import { useReveal } from "./useReveal";
import styles from "./BusinessModel.module.css";

const MODELS = [
  {
    segment: "B2C",
    title: "Farmers & Smallholders",
    who: "Individual farmers and cooperatives",
    what: "Sensor hardware kit + mobile dashboard subscription",
    revenue: "Hardware sale + monthly SaaS fee",
    angle: "Affordable entry point with tiered plans. Low-cost hardware subsidized by recurring software revenue.",
    color: "green",
    icon: "🌾",
  },
  {
    segment: "B2B",
    title: "Agribusiness & Greenhouses",
    who: "Large farms, greenhouse operators, agricultural enterprises",
    what: "Multi-zone deployment + enterprise analytics + API access",
    revenue: "Volume hardware + annual enterprise license",
    angle: "Per-hectare pricing with enterprise analytics dashboards, white-label options, and dedicated support.",
    color: "cyan",
    icon: "🏢",
  },
  {
    segment: "B2G",
    title: "Government & NGOs",
    who: "Ministries of agriculture, international development organizations, public programs",
    what: "Regional deployment + government dashboard + data export + policy analytics",
    revenue: "Project-based + annual data platform license",
    angle: "National-scale deployment with public dashboards, compliance reporting, and policy-ready insights.",
    color: "amber",
    icon: "🏛",
  },
];

export default function BusinessModel() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="business-model" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">BUSINESS MODEL</div>
          <h2 className="headline-lg font-serif">
            Three Revenue Streams.{" "}
            <span className={styles.accent}>One Platform.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {MODELS.map((m, i) => (
            <div
              key={m.segment}
              className={`${styles.card} ${styles[`card_${m.color}`]}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardEmoji}>{m.icon}</span>
                <span className={`${styles.cardSegment} font-mono`}>{m.segment}</span>
              </div>
              <h3 className={styles.cardTitle}>{m.title}</h3>

              <div className={styles.cardRow}>
                <span className={`${styles.cardLabel} font-mono`}>WHO</span>
                <span className={styles.cardValue}>{m.who}</span>
              </div>
              <div className={styles.cardRow}>
                <span className={`${styles.cardLabel} font-mono`}>WHAT</span>
                <span className={styles.cardValue}>{m.what}</span>
              </div>
              <div className={styles.cardRow}>
                <span className={`${styles.cardLabel} font-mono`}>REVENUE</span>
                <span className={styles.cardValue}>{m.revenue}</span>
              </div>

              <div className={styles.cardAngle}>
                <p className={styles.cardAngleText}>{m.angle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
