"use client";

import { useReveal } from "./useReveal";
import styles from "./Features.module.css";

const FEATURES = [
  {
    title: "Low-Cost Deployment",
    desc: "Hardware designed for emerging-market economics. 10x more affordable than competitor field stations.",
    icon: "◈",
    color: "green",
  },
  {
    title: "Offline-First Operation",
    desc: "Full data capture, local storage, and edge processing — no internet dependency.",
    icon: "◉",
    color: "cyan",
  },
  {
    title: "Solar-Powered Reliability",
    desc: "Every node runs on solar with battery backup. Zero operational energy cost after deployment.",
    icon: "☀",
    color: "amber",
  },
  {
    title: "Explainable AI",
    desc: "Every alert and recommendation comes with a clear explanation. No black-box predictions.",
    icon: "⟐",
    color: "green",
  },
  {
    title: "Open REST API",
    desc: "Enterprise-grade APIs for seamless integration with existing farm management and government systems.",
    icon: "⟨/⟩",
    color: "cyan",
  },
  {
    title: "Field Serviceability",
    desc: "Modular, ruggedized design. Any node can be replaced or serviced by field technicians — no lab required.",
    icon: "⚙",
    color: "green",
  },
  {
    title: "Emerging-Market Ready",
    desc: "Purpose-built for Azerbaijan, CIS, Central Asia, MENA, and markets where connectivity is unreliable.",
    icon: "◎",
    color: "amber",
  },
  {
    title: "Multi-Domain Expansion",
    desc: "Architecture supports agriculture, greenhouses, urban parks, environmental monitoring, and infrastructure.",
    icon: "⬡",
    color: "cyan",
  },
];

export default function Features() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="features" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">DIFFERENTIATORS</div>
          <h2 className="headline-lg font-serif">
            Why ECHRON Wins Where{" "}
            <span className={styles.accent}>Others Fail.</span>
          </h2>
          <p className="body-lg" style={{ marginTop: "16px" }}>
            ECHRON is not another cloud dashboard for Silicon Valley farms.{" "}
            <strong style={{ color: "var(--text-primary)" }}>
              It&apos;s built for real fields in Azerbaijan, CIS, Central Asia, and MENA.
            </strong>
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={styles.card}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={`${styles.cardIcon} ${styles[`icon_${f.color}`]}`}>
                {f.icon}
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{f.title}</h3>
                <p className={styles.cardDesc}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
