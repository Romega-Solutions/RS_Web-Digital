import Image from "next/image";
import Link from "next/link";
import { AppButton } from "@/components/atoms/Button";
import {
  advantageStatement,
  closing,
  commercialTerms,
  engagementTiers,
  fractionalSalesHeadline,
  fractionalSalesSubhead,
  fractionalSalesSupportLine,
  howWeWork,
  overallMessage,
  problemCopy,
  proofPoints,
  robbieProfile,
  services,
  themeSteps,
  verticals,
} from "./fractionalSalesData";
import styles from "./FractionalSalesPage.module.css";

export function FractionalSalesPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Fractional Sales & Business Development</p>
          <h1 className={styles.heroTitle}>{fractionalSalesHeadline}</h1>
          <p className={styles.heroCopy}>{fractionalSalesSubhead}</p>
          <p className={styles.heroNote}>{fractionalSalesSupportLine}</p>
          <div className={styles.actions}>
            <AppButton href="/contact" variant="primary" size="lg">
              Book a consultation
            </AppButton>
            <a className={styles.secondaryLink} href="#engagement-options">
              See engagement options
            </a>
          </div>
          <p className={styles.theme}>
            {themeSteps.map((step, index) => (
              <span key={step}>
                {index > 0 ? <span className={styles.themeArrow}> → </span> : null}
                <span className={styles.themeStep}>{step}</span>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="why-romega">
        <div className={styles.inner}>
          <h2 id="why-romega" className={styles.heading}>
            The sales leadership gap
          </h2>
          <div className={styles.stack}>
            {problemCopy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{advantageStatement}</p>
            <p>{overallMessage}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="what-we-deliver">
        <div className={styles.inner}>
          <h2 id="what-we-deliver" className={styles.heading}>
            What we deliver
          </h2>
          <p className={styles.lead}>
            Embedded, not advisory. Robbie works inside the commercial motion — prospecting, meetings, and follow-through — rather than handing over a plan and leaving.
          </p>
          <div className={styles.cardGrid}>
            {services.map((service) => (
              <article key={service.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardCopy}>{service.detail}</p>
              </article>
            ))}
          </div>
          <h3 className={`${styles.heading} mt-10 text-2xl`}>How we work</h3>
          <ul className={styles.workList}>
            {howWeWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.lead}>
            Market research and analyst support for semiconductors, AI infrastructure, photonics, and data centers sits alongside this work.{" "}
            <Link className={styles.researchLink} href="/market-research">
              Read the market research
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="verticals">
        <div className={styles.inner}>
          <h2 id="verticals" className={styles.heading}>
            Industries we focus on
          </h2>
          <ul className={styles.pills}>
            {verticals.map((vertical) => (
              <li key={vertical} className={styles.pill}>
                {vertical}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="engagement-options"
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="engagement-heading"
      >
        <div className={styles.inner}>
          <h2 id="engagement-heading" className={styles.heading}>
            Engagement options
          </h2>
          <p className={styles.lead}>
            Choose the level of access and involvement that fits your goals. Prices are monthly retainers.
          </p>
          <div className={styles.tiers}>
            {engagementTiers.map((tier) => (
              <article
                key={tier.name}
                className={`${styles.tier} ${"featured" in tier && tier.featured ? styles.tierFeatured : ""}`}
              >
                <p className={styles.tierPrice}>
                  {tier.price} <span className={styles.tierPeriod}>/ month</span>
                </p>
                <p className={styles.tierName}>{tier.name}</p>
                <p className={styles.tierTagline}>{tier.tagline}</p>
                <ul className={styles.tierList}>
                  {tier.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className={styles.terms}>{commercialTerms}</p>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="leadership">
        <div className={styles.inner}>
          <h2 id="leadership" className={styles.heading}>
            Leadership
          </h2>
          <div className={styles.profile}>
            <Image
              src={robbieProfile.imageSrc}
              alt={robbieProfile.imageAlt}
              width={512}
              height={512}
              className={styles.photo}
            />
            <div>
              <h3 className={styles.profileName}>{robbieProfile.name}</h3>
              <p className={styles.profileTitle}>{robbieProfile.title}</p>
              <p className={styles.profileLinks}>
                <a href={robbieProfile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${robbieProfile.email}`}>{robbieProfile.email}</a>
              </p>
              <p className={styles.lead}>{robbieProfile.summary}</p>
              <ul className={styles.experience}>
                {robbieProfile.experience.map((item) => (
                  <li key={`${item.org}-${item.dates}`}>
                    <p className={styles.role}>{item.role}</p>
                    <p className={styles.roleMeta}>
                      {item.org} · {item.dates}
                    </p>
                    <p className={styles.roleDetail}>{item.detail}</p>
                  </li>
                ))}
              </ul>
              <h3 className={`${styles.heading} mt-8 text-2xl`}>Education</h3>
              <ul className={styles.workList}>
                {robbieProfile.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="track-record">
        <div className={styles.inner}>
          <h2 id="track-record" className={styles.heading}>
            Track record
          </h2>
          <ul className={styles.stats}>
            {proofPoints.map((point) => (
              <li key={point.label} className={styles.stat}>
                <p className={styles.statValue}>{point.value}</p>
                <p className={styles.statLabel}>{point.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.close} aria-labelledby="closing">
        <div className={styles.closeInner}>
          <h2 id="closing" className={styles.closeTitle}>
            {closing.title}
          </h2>
          <p className={styles.closeCopy}>{closing.copy}</p>
          <div className={styles.actions}>
            <AppButton href="/contact" variant="primary" size="lg">
              Book a consultation
            </AppButton>
            <a className={styles.secondaryLink} href={`mailto:${robbieProfile.email}`}>
              {robbieProfile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
