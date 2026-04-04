"use client";

import Image from "next/image";
import { useReveal } from "./useReveal";
import styles from "./Team.module.css";

const MEMBERS = [
  {
    name: "Tunjay Isgandarli",
    role: "Chief Executive Officer",
    tagline: "Leads ECHRON's vision, strategy, and market expansion across emerging economies.",
    photo: "/tunjay.jpeg",
    color: "cyan",
  },
  {
    name: "Ilham Suleymanov",
    role: "Chief Product Officer",
    tagline: "Architect of the platform experience. Bridges product vision with engineering reality.",
    photo: "/ilham.jpeg",
    color: "green",
  },
  {
    name: "Jahid Jabizada",
    role: "Chief Technology Officer",
    tagline: "The mind behind the hardware. Designs the sensor nodes and mesh communication layer.",
    photo: "/jahid.jpeg",
    color: "amber",
  },
  {
    name: "Javid Jalilov",
    role: "Software Engineer",
    tagline: "Builds the systems that turn raw field data into actionable intelligence.",
    photo: "/javid.jpeg",
    color: "green",
  },
];

export default function Team() {
  const [ref, visible] = useReveal(0.1);

  return (
    <section className={`${styles.section} section`} id="team" ref={ref}>
      <div className="grid-overlay" />
      <div className={`container ${visible ? styles.visible : ""}`}>
        <div className="section-header">
          <div className="eyebrow eyebrow-center font-mono">THE TEAM</div>
          <h2 className="headline-lg font-serif">
            Built by People Who{" "}
            <span className={styles.accent}>Understand the Field.</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {MEMBERS.map((m, i) => (
            <div
              key={m.name}
              className={`${styles.card} ${styles[`card_${m.color}`]}`}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className={styles.photoWrap}>
                <div className={styles.photoRing} />
                <Image
                  src={m.photo}
                  alt={m.name}
                  width={160}
                  height={160}
                  className={styles.photo}
                />
              </div>
              <h3 className={styles.name}>{m.name}</h3>
              <span className={`${styles.role} font-mono`}>{m.role}</span>
              <p className={styles.tagline}>{m.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
