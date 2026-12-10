import Image from "next/image";
import Link from "next/link";
import ArchiveGallery from "./components/ArchiveGallery";
import ContactPrompt from "./components/ContactPrompt";
import MoooveWordmark from "./components/MoooveWordmark";
import ShowreelIntro from "./components/ShowreelIntro";
import { DEFAULT_SOCIAL_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createPageMetadata } from "./seo";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  title: `${SITE_NAME} — Motion Designer & GenAI Creative Technologist`,
  description: SITE_DESCRIPTION,
  path: "/",
  image: DEFAULT_SOCIAL_IMAGE,
  imageAlt: `${SITE_NAME} portfolio`,
  imageWidth: 1200,
  imageHeight: 630,
  absoluteTitle: true,
});

const bookingUrl = "https://calendly.com/pushkina-katrine/30min";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${SITE_NAME} Portfolio`,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      jobTitle: "Motion Designer and GenAI Creative Technologist",
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Seattle", addressRegion: "WA", addressCountry: "US" },
      sameAs: ["https://www.linkedin.com/in/ekaterina-pushkina-768b86244/"],
      knowsAbout: ["Motion design", "Generative AI", "Creative technology", "Brand systems", "Technology storytelling"],
    },
  ],
};

export default function Home() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <ShowreelIntro />

      <header id="portfolio" className={styles.header}>
        <Link href="/" className={styles.name}>Ekaterina Pushkina</Link>
        <nav aria-label="Portfolio navigation">
          <a href="#selected-work">Works</a>
          <a href="#about">About me</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className={styles.bookingButton} href={bookingUrl}>
          Book a call
        </a>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <h1>Motion designer specializing in technology storytelling, brand systems, and scalable content production.</h1>
        </div>
        <div className={styles.heroInteractive}><MoooveWordmark /></div>
      </section>

      <ArchiveGallery />

      <section id="about" className={`${styles.section} ${styles.about}`}>
        <div className={styles.sectionLabel}>About me</div>
        <div className={styles.aboutContent}>
          <div>
            <p>I’m Ekaterina, a Seattle-based GenAI creative technologist and motion designer with six years of experience. I turn complex ideas into clear visual stories and build reusable systems that help ambitious creative work scale.</p>
            <div className={styles.aboutInvite}>
              <p>Let’s work together</p>
              <div className={styles.aboutSmile} aria-hidden="true">(˶&gt; ᵕ &lt;˶)</div>
            </div>
          </div>
          <div className={styles.aboutPhotoWrap}>
            <Image
              className={styles.aboutPhoto}
              src="/media/about/ekaterina.jpg"
              alt="Ekaterina Pushkina sitting on a vintage truck among spring flowers"
              width={960}
              height={1280}
              sizes="(max-width: 800px) 160px, 200px"
            />
          </div>
        </div>
      </section>

      <section id="contact" className={`${styles.section} ${styles.contact}`}>
        <div className={styles.sectionLabel}>Contact</div>
        <div className={styles.contactLinks}>
          <a className={styles.bookingButton} href={bookingUrl}>Book a call</a>
          <a href="mailto:pushkina.katrine@gmail.com">pushkina.katrine@gmail.com</a>
          <a href="https://www.linkedin.com/in/ekaterina-pushkina-768b86244/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      <footer className={styles.footer}><span>Ekaterina Pushkina</span><a href="#top">Back to top <span className="iconGlyph">↑</span></a></footer>
      <ContactPrompt />
    </main>
  );
}
