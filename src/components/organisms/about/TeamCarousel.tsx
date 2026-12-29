"use client";

import { TEAM_MEMBERS, type TeamMember } from "@/lib/constants";
import { SectionIntro } from "@/components/molecules/content/SectionIntro";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import styles from "./TeamCarousel.module.css";

type TeamCarouselProps = {
  onMemberClick?: (member: TeamMember) => void;
};

const CENTER_SLOT = 3;

function getViewportSlotCount() {
  if (typeof window === "undefined") {
    return 1;
  }

  if (window.matchMedia("(min-width: 1340px)").matches) {
    return 7;
  }

  if (window.matchMedia("(min-width: 1024px)").matches) {
    return 5;
  }

  if (window.matchMedia("(min-width: 640px)").matches) {
    return 3;
  }

  return 1;
}

export function TeamCarousel({ onMemberClick }: TeamCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(Math.min(getViewportSlotCount(), TEAM_MEMBERS.length));
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => {
      window.removeEventListener("resize", updateVisibleCount);
    };
  }, []);

  const handleScroll = useCallback(
    (direction: 1 | -1) => {
      if (isAnimating) {
        return;
      }

      setIsAnimating(true);
      setCurrentIndex((previousIndex) => {
        const nextIndex = previousIndex + direction;

        if (nextIndex >= TEAM_MEMBERS.length) {
          return 0;
        }

        if (nextIndex < 0) {
          return TEAM_MEMBERS.length - 1;
        }

        return nextIndex;
      });

      window.setTimeout(() => setIsAnimating(false), 600);
    },
    [isAnimating],
  );

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) {
      return;
    }

    setIsAnimating(true);
    setCurrentIndex(index);
    window.setTimeout(() => setIsAnimating(false), 600);
  };

  const onTouchStart = (event: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(event.targetTouches[0].clientX);
  };

  const onTouchMove = (event: TouchEvent) => {
    setTouchEnd(event.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStart === null || touchEnd === null) {
      return;
    }

    const distance = touchStart - touchEnd;

    if (distance > 50) {
      handleScroll(1);
    }

    if (distance < -50) {
      handleScroll(-1);
    }
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handleScroll(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleScroll(1);
    }
  };

  const startPosition = CENTER_SLOT - Math.floor(visibleCount / 2);
  const visibleMembers = Array.from({ length: visibleCount }, (_, offset) => {
    const relativePosition = offset - Math.floor(visibleCount / 2);
    const index =
      (currentIndex + relativePosition + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;

    return {
      member: TEAM_MEMBERS[index],
      position: startPosition + offset,
    };
  });

  return (
    <section className={styles.root} aria-labelledby="team-heading">
      <div className={styles["bg-grid"]} aria-hidden="true" />

      <div className={styles.container}>
        <SectionIntro
          align="center"
          className={styles.header}
          titleClassName={styles.teamTitle}
          bodyClassName={styles.teamBody}
          title={<span id="team-heading">Meet the People Behind Romega</span>}
          body="A team shaped by practical experience in talent, brand support, and steady business growth."
        />

        <div
          className={styles["track-wrapper"]}
          tabIndex={0}
          onKeyDown={handleTrackKeyDown}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div ref={trackRef} className={styles.track}>
            {visibleMembers.map(({ member, position }) => {
              const isCenter = position === CENTER_SLOT;
              const positionClass = styles[`item--position-${position}`];
              const centerClass = isCenter ? styles["item--center"] : "";

              return (
                <div
                  key={member.id}
                  className={`${styles.item} ${positionClass} ${centerClass}`}
                >
                  <div className={styles.card}>
                    <a
                      href={member.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.imageLink}
                      aria-label={`Open ${member.name}'s image in a new tab`}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className={styles.image}
                        sizes="(max-width: 768px) 200px, 400px"
                      />
                    </a>

                    <div className={styles.overlay}>
                      <h3 className={styles.name}>{member.name}</h3>
                      <p className={styles.role}>{member.title}</p>
                    </div>

                    {isCenter ? (
                      <button
                        type="button"
                        className={styles.cta}
                        onClick={() => onMemberClick?.(member)}
                        aria-label={`Open ${member.name} profile`}
                      >
                        View Profile
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.button}
            onClick={() => handleScroll(-1)}
            aria-label="Previous team member"
            disabled={isAnimating}
          >
            <span className={styles.icon} aria-hidden="true">
              &lt;
            </span>
          </button>

          <div className={styles.dots}>
            {TEAM_MEMBERS.map((member, index) => {
              const isActive = index === currentIndex;

              return (
                <button
                  key={member.id}
                  type="button"
                  className={`${styles.dot} ${isActive ? styles["dot--active"] : ""}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to ${member.name}`}
                  aria-current={isActive ? "true" : "false"}
                />
              );
            })}
          </div>

          <button
            type="button"
            className={styles.button}
            onClick={() => handleScroll(1)}
            aria-label="Next team member"
            disabled={isAnimating}
          >
            <span className={styles.icon} aria-hidden="true">
              &gt;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
