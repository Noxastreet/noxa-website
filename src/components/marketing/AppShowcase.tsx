"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

import type { Locale } from "@/i18n/landing-copy";

import styles from "./MarketingPages.module.css";

const copy = {
  en: {
    eyebrow: "THE NOXA APP",
    title: "The full experience lives in the app.",
    body: "The website helps you discover what is happening. The app is where NOXA becomes your automotive space.",
    status: "Mobile app · beta testing",
    cta: "Discover the app",
    features: [
      ["01", "Map", "See the automotive world around you."],
      ["02", "Crew", "Your people, vehicles and community in one place."],
      ["03", "Live Drive", "Drive together and stay connected on the road."],
      ["04", "Garage", "Build your profile around the vehicles you own."],
      ["05", "Events", "Move from discovery to the event without losing context."],
    ],
  },
  el: {
    eyebrow: "ΤΟ NOXA APP",
    title: "Η πλήρης εμπειρία βρίσκεται στο app.",
    body: "Το website σε βοηθά να ανακαλύψεις τι γίνεται. Στο app το NOXA γίνεται ο δικός σου automotive χώρος.",
    status: "Mobile app · δοκιμαστική έκδοση",
    cta: "Δες το app",
    features: [
      ["01", "Map", "Δες την automotive σκηνή γύρω σου."],
      ["02", "Crew", "Άτομα, οχήματα και κοινότητα σε ένα μέρος."],
      ["03", "Live Drive", "Οδήγησε μαζί με άλλους και μείνε συνδεδεμένος."],
      ["04", "Garage", "Χτίσε το profile σου γύρω από τα οχήματά σου."],
      ["05", "Events", "Από την ανακάλυψη στο event χωρίς να χάνεις το context."],
    ],
  },
} as const;

const betaCopy = {
  en: {
    eyebrow: "NOXA · EARLY ACCESS",
    title: "Become a NOXA beta tester.",
    body: "Try NOXA before its public release and help us improve the app.",
    android: "Android · Closed beta",
    group: "1. Join the Google Group using the same Google account you use in Google Play.",
    groupButton: "Join Google Group",
    optIn: "2. Open the testing link and select Become a tester.",
    optInButton: "Become a tester",
    install: "3. Open Google Play and install NOXA.",
    installButton: "Install NOXA",
    note: "If NOXA is unavailable, check that you joined the group and are using the same Google account. Access may take time to activate.",
    ios: "iPhone · TestFlight",
    iosSteps: ["Install TestFlight from the App Store.", "Ask the NOXA team for an invitation to the beta.", "Open the invitation in TestFlight, accept it and install NOXA."],
    iosButton: "Get TestFlight",
    disclaimer: "This is a pre-release version. Some features may change or not work as expected.",
  },
  el: {
    eyebrow: "NOXA · ΠΡΩΙΜΗ ΠΡΟΣΒΑΣΗ",
    title: "Γίνε beta tester του NOXA.",
    body: "Δοκίμασε το NOXA πριν από την επίσημη κυκλοφορία και βοήθησέ μας να το βελτιώσουμε.",
    android: "Android · Κλειστή δοκιμή",
    group: "1. Μπες στην ομάδα Google με τον ίδιο λογαριασμό Google που χρησιμοποιείς στο Play Store.",
    groupButton: "Μπες στην ομάδα Google",
    optIn: "2. Άνοιξε τον σύνδεσμο δοκιμής και πάτησε «Γίνε δοκιμαστής» (Become a tester).",
    optInButton: "Γίνε δοκιμαστής",
    install: "3. Άνοιξε το Google Play και εγκατέστησε το NOXA.",
    installButton: "Εγκατάσταση NOXA",
    note: "Αν δεν εμφανίζεται η εφαρμογή, βεβαιώσου ότι έχεις μπει στην ομάδα και χρησιμοποιείς τον ίδιο λογαριασμό Google. Η ενεργοποίηση της πρόσβασης μπορεί να χρειαστεί λίγο χρόνο.",
    ios: "iPhone · TestFlight",
    iosSteps: ["Κατέβασε το TestFlight από το App Store.", "Ζήτησε πρόσκληση για τη δοκιμαστική έκδοση από την ομάδα του NOXA.", "Άνοιξε την πρόσκληση στο TestFlight, αποδέξου την και εγκατέστησε το NOXA."],
    iosButton: "Κατέβασε το TestFlight",
    disclaimer: "Πρόκειται για δοκιμαστική έκδοση. Ορισμένες λειτουργίες ενδέχεται να αλλάξουν ή να μη λειτουργούν σωστά.",
  },
} as const;

const androidBetaSteps = [
  ["group", "groupButton", "https://groups.google.com/g/noxa-android-beta/about"],
  ["optIn", "optInButton", "https://play.google.com/apps/testing/com.karaketidis.noxa"],
  ["install", "installButton", "https://play.google.com/store/apps/details?id=com.karaketidis.noxa"],
] as const;

function BetaAccess({ locale }: { locale: Locale }) {
  const t = betaCopy[locale];
  const panel = { border: "1px solid rgba(255,255,255,.13)", borderRadius: 16, padding: "clamp(18px, 3vw, 32px)", background: "rgba(255,255,255,.025)", minWidth: 0 };
  return (
    <section id="beta" className={styles.section} aria-labelledby="noxa-beta-heading" style={{ paddingBlock: "clamp(48px, 7vw, 88px)", scrollMarginTop: 96 }}>
      <div className={styles.shell}>
        <p className={styles.eyebrow}>{t.eyebrow}</p>
        <h2 id="noxa-beta-heading" style={{ fontSize: "clamp(32px, 5vw, 58px)", lineHeight: 1.08, fontWeight: 760, letterSpacing: "-.04em", margin: "12px 0 16px" }}>{t.title}</h2>
        <p className={styles.body}>{t.body}</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16, marginTop: 28 }}>
          <article style={panel}>
            <h3 style={{ fontSize: 24, fontWeight: 750, marginBottom: 20 }}>{t.android}</h3>
            <div style={{ display: "grid", gap: 18 }}>
              {androidBetaSteps.map(([step, button, url], index) => (
                <div key={step}>
                  <p className={styles.body} style={{ fontSize: 15, marginBottom: 9 }}>{t[step]}</p>
                  <a className={index === 1 ? styles.primary : styles.secondary} href={url}>{t[button]} <span aria-hidden="true">→</span></a>
                </div>
              ))}
            </div>
            <p className={styles.body} style={{ fontSize: 13, marginTop: 20 }}>{t.note}</p>
          </article>
          <article style={panel}>
            <h3 style={{ fontSize: 24, fontWeight: 750, marginBottom: 20 }}>{t.ios}</h3>
            <ol style={{ display: "grid", gap: 14, paddingLeft: 21, listStyle: "decimal", marginBottom: 22 }}>
              {t.iosSteps.map((step) => <li className={styles.body} style={{ fontSize: 15 }} key={step}>{step}</li>)}
            </ol>
            <a className={styles.secondary} href="https://apps.apple.com/app/testflight/id899247664">{t.iosButton} <span aria-hidden="true">→</span></a>
          </article>
        </div>
        <p className={styles.body} style={{ fontSize: 13, marginTop: 20 }}>{t.disclaimer}</p>
      </div>
    </section>
  );
}

export function AppShowcase({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const t = copy[locale];
  const href = locale === "el" ? "/el/app" : "/app";
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 72%", "end 35%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.28,
  });

  return (
    <>
    <BetaAccess locale={locale} />
    <section ref={sectionRef} className={styles.section} aria-labelledby="noxa-app-heading">
      <div className={styles.shell}>
        <div className={styles.story}>
          <div className={styles.sticky}>
            <m.p
              className={styles.eyebrow}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              {t.eyebrow}
            </m.p>
            <m.h2
              id="noxa-app-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: reduceMotion ? 0 : .7, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.title}
            </m.h2>
            <m.p
              className={styles.body}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: reduceMotion ? 0 : .62, delay: reduceMotion ? 0 : .08, ease: [0.22, 1, 0.36, 1] }}
            >
              {t.body}
            </m.p>

            <p className={styles.status}>{t.status}</p>

            <div className={styles.ctaRow}>
              <Link className={styles.secondary} href={href}>
                {t.cta} <span aria-hidden="true">→</span>
              </Link>
            </div>

            {!reduceMotion ? (
              <div className={styles.progressTrack} aria-hidden="true">
                <m.span className={styles.progressBar} style={{ scaleY: progress }} />
              </div>
            ) : null}
          </div>

          <div className={styles.featureStack}>
            {t.features.map(([index, title, body], itemIndex) => (
              <m.article
                className={styles.feature}
                key={index}
                initial={reduceMotion ? false : { opacity: 0, y: 42, scale: .985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={reduceMotion ? undefined : { y: -7 }}
                viewport={{ once: true, amount: .22 }}
                transition={{
                  duration: reduceMotion ? 0 : .68,
                  delay: reduceMotion ? 0 : Math.min(itemIndex * .035, .14),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles.featureTop}>
                  <span>{index}</span>
                  <small>{title}</small>
                </div>

                <div className={styles.featureVisual} aria-hidden="true">
                  <i className={styles.orbit} />
                  <i className={styles.orbitSecondary} />
                  <strong>{index}</strong>
                </div>

                <h3>{title}</h3>
                <p>{body}</p>
              </m.article>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
