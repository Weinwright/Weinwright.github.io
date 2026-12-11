import Link from "next/link";
import { caseStudies } from "../caseStudies";
import styles from "./CaseStudyNavigation.module.css";

export default function CaseStudyNavigation({ currentPath }: { currentPath: string }) {
  return (
    <nav className={styles.navigation} aria-label="Case studies">
      <h2>Case studies</h2>
      <ul>
        {caseStudies.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} aria-current={href === currentPath ? "page" : undefined}>
              <span className={styles.title}>{label}</span>
              <span className={styles.arrow} aria-hidden="true">
                {href === currentPath ? "•" : "↗"}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
