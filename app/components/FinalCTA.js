"use client";

import { useReveal } from "./useReveal";
import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="contact" ref={ref}>
      <div className={styles.bgGlow} />
      <div className="grid-overlay" />

      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className={styles.content}>
          <div className={`eyebrow eyebrow-center font-mono ${styles.eyebrow}`}>
            JOIN THE MISSION
          </div>

          <h2 className={`${styles.headline} font-serif`}>
            The Next Generation of Agriculture
            <br />
            <span className={styles.accent}>Starts Underground.</span>
          </h2>

          <p className={styles.body}>
            We&apos;re scaling pilot deployments, expanding across the CIS region, and building
            the AI layer into a category-defining platform. The opportunity to shape the
            future of field intelligence has never been more tangible.
          </p>

          <div className={styles.ctas}>
            <a href="mailto:invest@echron.io" className="btn-primary" id="cta-investor">
              Book an Investor Call
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="mailto:pilot@echron.io" className="btn-secondary" id="cta-pilot">
              Request Pilot Access
            </a>
          </div>

          <p className={styles.trust}>
            A platform built for the field, designed for scale.
          </p>
        </div>
      </div>
    </section>
  );
}
