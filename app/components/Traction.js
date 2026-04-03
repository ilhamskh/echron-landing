"use client";

import { useReveal } from "./useReveal";
import AnimatedCounter from "./AnimatedCounter";
import styles from "./Traction.module.css";

const KPIS = [
  { value: "50", suffix: "+", label: "Nodes Planned", color: "green" },
  { value: "120", suffix: "", label: "Hectares Targeted", color: "cyan" },
  { value: "3", suffix: "", label: "Pilot Partners", color: "amber" },
  { value: "99.2", suffix: "%", label: "Data Capture Rate", color: "green" },
];

const MILESTONES = [
  {
    phase: "Q1 2026",
    title: "MVP & Prototype",
    desc: "Sensor hardware design, firmware development, initial mesh protocol testing.",
    status: "completed",
  },
  {
    phase: "Q2 2026",
    title: "Azerbaijan Pilot",
    desc: "First field deployment in Azerbaijan. Testing real-world conditions, gathering data.",
    status: "active",
  },
  {
    phase: "Q3–Q4 2026",
    title: "Platform Launch",
    desc: "Dashboard, API, AI engine integration. First paying customers onboarded.",
    status: "upcoming",
  },
  {
    phase: "2027",
    title: "CIS Expansion",
    desc: "Commercial rollout across Azerbaijan, Georgia, Kazakhstan. Government partnerships initiated.",
    status: "upcoming",
  },
  {
    phase: "2028",
    title: "MENA & Scale",
    desc: "Enter Turkey, UAE, Saudi Arabia. Enterprise tier and multi-domain verticals live.",
    status: "upcoming",
  },
];

export default function Traction() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="traction" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">TRACTION & ROADMAP</div>
          <h2 className="headline-lg font-serif">
            Pilot-Ready.{" "}
            <span className={styles.accent}>Expansion-Minded.</span>
          </h2>
        </div>

        {/* KPIs */}
        <div className={styles.kpis}>
          {KPIS.map((kpi, i) => (
            <div
              key={kpi.label}
              className={`${styles.kpiCard} ${styles[`kpi_${kpi.color}`]}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="stat-number">
                <AnimatedCounter end={kpi.value} suffix={kpi.suffix} />
              </span>
              <span className={styles.kpiLabel}>{kpi.label}</span>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className={styles.timeline}>
          {MILESTONES.map((m, i) => (
            <div
              key={m.phase}
              className={`${styles.milestone} ${styles[`ms_${m.status}`]}`}
              style={{ transitionDelay: `${0.3 + i * 0.12}s` }}
            >
              <div className={styles.msLeft}>
                <div className={styles.msDot} />
                {i < MILESTONES.length - 1 && <div className={styles.msLine} />}
              </div>
              <div className={styles.msContent}>
                <div className={styles.msHeader}>
                  <span className={`${styles.msPhase} font-mono`}>{m.phase}</span>
                  {m.status === "active" && (
                    <span className={styles.msActive}>● ACTIVE</span>
                  )}
                  {m.status === "completed" && (
                    <span className={styles.msCompleted}>✓ DONE</span>
                  )}
                </div>
                <h3 className={styles.msTitle}>{m.title}</h3>
                <p className={styles.msDesc}>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
