import Image from "next/image";
import { SiInstagram, SiLinkedin, SiTelegram, SiWhatsapp } from "react-icons/si";
import styles from "./page.module.css";

export const metadata = {
  title: "Zeinullah Iman | Contacts",
  description: "Connect with Zeinullah Iman on Telegram, WhatsApp, LinkedIn, or Instagram, and watch his video.",
  alternates: { canonical: "/zein-contacts/" },
};

const contacts = [
  {
    label: "Telegram",
    detail: "@zeinullahiman",
    href: "https://t.me/zeinullahiman",
    Icon: SiTelegram,
  },
  {
    label: "WhatsApp",
    detail: "+971 55 840 2910",
    href: "https://wa.me/971558402910",
    Icon: SiWhatsapp,
  },
  {
    label: "LinkedIn",
    detail: "zeinullahiman",
    href: "https://www.linkedin.com/in/zeinullahiman/",
    Icon: SiLinkedin,
  },
  {
    label: "Instagram",
    detail: "@zeinullahiman",
    href: "https://www.instagram.com/zeinullahiman/",
    Icon: SiInstagram,
  },
];

export default function ZeinContactsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <a className={styles.brand} href="/" aria-label="Visit Silence home page">
            <Image src="/logo.svg" alt="Silence logo" width={120} height={44} priority />
          </a>
          <a className={styles.websiteButton} href="/">
            Visit website
          </a>
        </header>

        <section className={styles.content} aria-labelledby="contacts-title">
          <p className={styles.eyebrow}>LET&apos;S CONNECT</p>
          <h1 id="contacts-title">Zeinullah Iman</h1>
          <p className={styles.intro}>Get in touch or follow along through the channels below.</p>

          <div className={styles.videoSection}>
            <div className={styles.videoFrame}>
              <iframe
                src="https://www.youtube-nocookie.com/embed/KE7Dt7tsJgk"
                title="Silence AI presentation video"
                width="560"
                height="315"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <a
              className={styles.videoLink}
              href="https://go.silenceai.net/MPB3Sk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch video in a new tab
            </a>
          </div>

          <div className={styles.contactList}>
            {contacts.map(({ label, detail, href, Icon }) => (
              <a
                className={styles.contactCard}
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${detail}`}
              >
                <span className={styles.icon} aria-hidden="true"><Icon /></span>
                <span className={styles.contactText}>
                  <span className={styles.contactLabel}>{label}</span>
                  <span className={styles.contactDetail}>{detail}</span>
                </span>
              </a>
            ))}
          </div>

          <p className={styles.phoneLine}>
            Prefer a call? <a href="tel:+971558402910">+971 55 840 2910</a>
          </p>
        </section>
      </div>
    </main>
  );
}
