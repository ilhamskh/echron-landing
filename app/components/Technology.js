"use client";

import { useReveal } from "./useReveal";
import styles from "./Technology.module.css";

const LAYERS = [
  {
    title: "Cloud Platform",
    desc: "Scalable, multi-tenant cloud architecture for real-time data ingestion, storage, and analytics.",
    color: "green",
  },
  {
    title: "AI & ML Layer",
    desc: "Anomaly detection, trend prediction, and explainable recommendation engine trained on diverse soil datasets.",
    color: "cyan",
  },
  {
    title: "Dashboard & Visualization",
    desc: "Mobile-first farmer dashboards, enterprise analytics portals, and government monitoring interfaces.",
    color: "green",
  },
  {
    title: "REST API Gateway",
    desc: "Comprehensive API layer for third-party integrations, custom dashboards, and data export pipelines.",
    color: "cyan",
  },
  {
    title: "Domain-Agnostic Core",
    desc: "Architecture designed for expansion beyond agriculture — greenhouses, parks, infrastructure, environmental monitoring.",
    color: "amber",
  },
];

export default function Technology() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="technology" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className={styles.layout}>
          <div className={styles.left}>
            <div className="eyebrow font-mono">TECHNOLOGY</div>
            <h2 className="headline-lg font-serif">
              Enterprise-Grade{" "}
              <span className={styles.accent}>Backbone.</span>
            </h2>
            <p className="body-lg" style={{ marginTop: "16px" }}>
              ECHRON is more than sensors. It&apos;s a full-stack intelligence platform —
              cloud-native, API-first, and built to scale across markets and domains.
            </p>

            <div className={styles.signals}>
              <span className={styles.signal}>
                <span className={styles.signalDot} style={{ background: "var(--green-glow)" }} />
                Production-grade
              </span>
              <span className={styles.signal}>
                <span className={styles.signalDot} style={{ background: "var(--cyan)" }} />
                Enterprise-ready
              </span>
              <span className={styles.signal}>
                <span className={styles.signalDot} style={{ background: "var(--amber)" }} />
                Extensible
              </span>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.stack}>
              {LAYERS.map((layer, i) => (
                <div
                  key={layer.title}
                  className={`${styles.layerCard} ${styles[`layer_${layer.color}`]}`}
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className={styles.layerDot} />
                  <div className={styles.layerContent}>
                    <h4 className={styles.layerTitle}>{layer.title}</h4>
                    <p className={styles.layerDesc}>{layer.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
