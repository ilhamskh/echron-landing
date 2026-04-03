import styles from "./Footer.module.css";

const NAV_LINKS = [
  { label: "Solution", href: "#solution" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Market", href: "#market" },
  { label: "Business Model", href: "#business-model" },
  { label: "Traction", href: "#traction" },
  { label: "Technology", href: "#technology" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>◈</span>
              <span className={styles.logoText}>ECHRON</span>
            </div>
            <p className={styles.mission}>
              Precision soil intelligence for every farm on earth.
              <br />
              Built for the field. Designed for scale.
            </p>
          </div>

          <div className={styles.links}>
            <h4 className={styles.linksTitle}>Navigate</h4>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={styles.link}>
                {link.label}
              </a>
            ))}
          </div>

          <div className={styles.contact}>
            <h4 className={styles.linksTitle}>Contact</h4>
            <a href="mailto:hello@echron.io" className={styles.link}>
              hello@echron.io
            </a>
            <a href="mailto:invest@echron.io" className={styles.link}>
              invest@echron.io
            </a>
            <a href="#" className={styles.link}>
              LinkedIn
            </a>
            <p className={styles.location}>Baku, Azerbaijan</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} ECHRON. All rights reserved.
          </span>
          <span className={styles.tagline}>
            Soil Intelligence Platform
          </span>
        </div>
      </div>
    </footer>
  );
}
