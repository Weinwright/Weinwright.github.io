"use client";

import { useEffect, useRef } from "react";
import styles from "../page.module.css";

export default function ContactPrompt() {
  const promptRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleScroll() {
      const prompt = promptRef.current;
      if (prompt?.open) {
        if (prompt.contains(document.activeElement)) {
          summaryRef.current?.focus({ preventScroll: true });
        }
        prompt.open = false;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closePrompt() {
    summaryRef.current?.focus({ preventScroll: true });
    if (promptRef.current) promptRef.current.open = false;
  }

  return (
    <details ref={promptRef} className={styles.contactPrompt}>
      <summary ref={summaryRef} aria-label="Need a password or have a question?">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3.2A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className={styles.contactPromptPanel}>
        <button type="button" className={styles.contactPromptClose} onClick={closePrompt} aria-label="Close contact prompt">
          <span aria-hidden="true">×</span>
        </button>
        <p>Need a password for a private case study or have a question? Reach out by email.</p>
        <a href="mailto:pushkina.katrine@gmail.com">pushkina.katrine@gmail.com</a>
      </div>
    </details>
  );
}
