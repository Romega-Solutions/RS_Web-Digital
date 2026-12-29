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
  pageCopy,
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
          <p className={styles.eyebrow}>{pageCopy.eyebrow}</p>
          <h1 className={styles.heroTitle}>{fractionalSalesHeadline}</h1>
          <p className={styles.heroCopy}>{fractionalSalesSubhead}</p>
          <p className={styles.heroNote}>{fractionalSalesSupportLine}</p>
          <div className={styles.actions}>
            <AppButton href={pageCopy.primaryCta.href} variant="primary" size="lg">
              {pageCopy.primaryCta.label}
            </AppButton>
            <a className={styles.secondaryLink} href={pageCopy.secondaryCta.href}>
              {pageCopy.secondaryCta.label}
            </a>
          </div>
          <ol className={styles.theme} aria-label="How Romega turns insight into revenue">
            {themeSteps.map((step, index) => (
              <li key={step}>
                {index > 0 ? (
                  <span className={styles.themeArrow} aria-hidden="true">
                    →
                  </span>
                ) : null}
                <span className={styles.themeStep}>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="why-romega">
        <div className={styles.inner}>
          <h2 id="why-romega" className={styles.heading}>
            {pageCopy.whyHeading}
          </h2>
          <div className={styles.stack}>
            {problemCopy.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{advantageStatement}</p>
            <p className={styles.message}>{overallMessage}</p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="what-we-deliver">
        <div className={styles.inner}>
          <h2 id="what-we-deliver" className={styles.heading}>
            {pageCopy.servicesHeading}
          </h2>
          <p className={styles.lead}>{pageCopy.servicesLead}</p>
          <div className={styles.cardGrid}>
            {services.map((service) => (
              <article key={service.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardCopy}>{service.detail}</p>
              </article>
            ))}
          </div>
          <h3 className={styles.subheading}>{pageCopy.howHeading}</h3>
          <ul className={styles.workList}>
            {howWeWork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.lead}>{pageCopy.researchLead}</p>
          <Link className={styles.researchLink} href={pageCopy.researchCta.href}>
            {pageCopy.researchCta.label}
          </Link>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="verticals">
        <div className={styles.inner}>
          <h2 id="verticals" className={styles.heading}>
            {pageCopy.verticalsHeading}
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
            {pageCopy.engagementHeading}
          </h2>
          <p className={styles.lead}>{pageCopy.engagementLead}</p>
          <div className={styles.tiers}>
            {engagementTiers.map((tier) => (
              <article key={tier.name} className={styles.tier}>
                <p className={styles.tierPrice}>
                  {tier.price} <span className={styles.tierPeriod}>/ month</span>
                </p>
                <h3 className={styles.tierName}>{tier.name}</h3>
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
            {pageCopy.leadershipHeading}
          </h2>
          <div className={styles.profile}>
            <Image
              src={robbieProfile.imageSrc}
              alt={robbieProfile.imageAlt}
              width={512}
              height={512}
              sizes="12rem"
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
              <h3 className={styles.subheading}>{pageCopy.educationHeading}</h3>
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
            {pageCopy.trackRecordHeading}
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
          <p className={styles.closeCopy}>{closing.support}</p>
          <div className={styles.actions}>
            <AppButton href={pageCopy.primaryCta.href} variant="primary" size="lg">
              {pageCopy.primaryCta.label}
            </AppButton>
            <a className={`${styles.secondaryLink} ${styles.emailLink}`} href={`mailto:${robbieProfile.email}`}>
              {robbieProfile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
