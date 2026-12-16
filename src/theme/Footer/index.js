import React from "react";
import ThemedImage from "@theme/ThemedImage";
import { XIcon, GitHubIcon, LinkedInIcon } from "@site/src/components/icons";
import styles from "./styles.module.css";

const NAV_LINKS = [
  { label: "Home", href: "https://linea.build/" },
  { label: "Blog", href: "https://linea.build/blog" },
  { label: "Privacy Policy", href: "https://linea.build/privacy-policy" },
  { label: "Terms of Service", href: "https://linea.build/terms-of-service" },
];

const SOCIAL_LINKS = [
  {
    label: "X (Twitter)",
    href: "https://x.com/lineabuild",
    icon: <XIcon aria-hidden="true" />,
  },
  {
    label: "GitHub",
    href: "https://github.com/Consensys-Incorporated/doc.linea",
    icon: <GitHubIcon aria-hidden="true" />,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/lineabuild",
    icon: <LinkedInIcon aria-hidden="true" />,
  },
];

export default function FooterWrapper() {
  return (
    <footer className={styles.footer}>
      <a
        href="https://linea.build/"
        className={styles.logoLink}
        aria-label="Linea homepage">
        <ThemedImage
          sources={{
            light: "/img/Linea_docs_logo.svg",
            dark: "/img/Linea_docs_logo_dark.svg",
          }}
          alt="Linea Docs"
          className={styles.logo}
        />
      </a>

      <nav className={styles.navLinks} aria-label="Footer navigation">
        {NAV_LINKS.map(({ label, href }) => (
          <a key={label} href={href} className={styles.navLink}>
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.socialIcons}>
        {SOCIAL_LINKS.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label={label}>
            {icon}
          </a>
        ))}
      </div>
    </footer>
  );
}
