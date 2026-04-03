"use client";

import { useReveal } from "./useReveal";
import AnimatedCounter from "./AnimatedCounter";
import styles from "./Market.module.css";

const MARKET_TIERS = [
  {
    label: "TAM",
    value: "28",
    suffix: "B",
    desc: "Global precision agriculture market by 2028",
    color: "green",
  },
  {
    label: "SAM",
    value: "4.2",
    suffix: "B",
    desc: "Emerging-market segment: CIS, MENA, Central Asia, Sub-Saharan Africa",
    color: "cyan",
  },
  {
    label: "SOM",
    value: "320",
    suffix: "M",
    desc: "Addressable within first 5 years across pilot and expansion markets",
    color: "amber",
  },
];

const ADJACENT = [
  "Urban Smart Infrastructure",
  "Greenhouse Operations",
  "Municipal Parks",
  "Water Management",
  "Environmental Monitoring",
];

export default function Market() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="market" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">MARKET OPPORTUNITY</div>
          <h2 className="headline-lg font-serif">
            A Massive Market,{" "}
            <span className={styles.accent}>Still Underserved.</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "16px" }}>
            Precision agriculture is a fast-growing global market — but emerging-market
            adoption lags far behind. ECHRON enters the gap.
          </p>
        </div>

        <div className={styles.tiers}>
          {MARKET_TIERS.map((tier, i) => (
            <div
              key={tier.label}
              className={`${styles.tierCard} ${styles[`tier_${tier.color}`]}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <span className={`${styles.tierLabel} font-mono`}>{tier.label}</span>
              <div className={styles.tierValue}>
                <span className="stat-number">
                  $<AnimatedCounter end={tier.value} suffix={tier.suffix} />
                </span>
              </div>
              <p className={styles.tierDesc}>{tier.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.adjacent}>
          <h3 className={styles.adjacentTitle}>Adjacent Expansion Verticals</h3>
          <div className={styles.adjacentGrid}>
            {ADJACENT.map((a) => (
              <span key={a} className={styles.adjacentPill}>
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
