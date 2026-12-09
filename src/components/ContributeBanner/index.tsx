import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { ArrowIcon } from "@site/src/components/icons";
import styles from "./styles.module.css";

export default function ContributeBanner(): React.ReactNode {
  return (
    <section
      className={clsx("margin-top--lg", "margin-bottom--lg", styles.section)}>
      <div className={styles.bannerContainer}>
        <div className={styles.banner}>
          <div className={styles.content}>
            <h2 className={styles.title}>Learn about Lineth</h2>
            <p className={styles.description}>
              Lineth is the open-source ZK-rollup stack that powers Linea. Learn about the Lineth protocol and how to deploy your own network.
            </p>
            <Link className={styles.button} to="https://docs.lineth.io">
              <span className={styles.buttonText}>Lineth docs</span>
              <ArrowIcon width="14" height="14" aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.illustration}>
            <div className={styles.decorativeDot1}></div>
            <div className={styles.decorativeDot2}></div>
            <div className={styles.decorativeDot3}></div>
            <img src="/img/contribute_illustration.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
