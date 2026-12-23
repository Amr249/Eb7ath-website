"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/buttons/Button.jsx";
import { RESEARCH_TEAM_FORM_URL } from "@/lib/externalLinks";
import { Icon } from "@/components/icon/Icon.jsx";
import { RevealGroup, RevealItem } from "@/lib/motion";

const STEP_ICONS = ["search", "users", "check-circle", "microscope"];

/** Fills while the section scrolls from 55% of the screen to its top. */
function TimelineLine({ sectionRef }) {
  const fillRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const span = window.innerHeight * 0.55;
      const progress = (span - sectionRef.current.getBoundingClientRect().top) / span;
      fillRef.current.style.transform = `scaleY(${Math.max(0, Math.min(1, progress))})`;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Listen only while the section is on screen
    const io = new IntersectionObserver(([entry]) => {
      schedule();
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true });
      else window.removeEventListener("scroll", schedule);
    });
    io.observe(sectionRef.current);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [sectionRef]);

  return (
    <div className="bl-steps__line" aria-hidden="true">
      <div className="bl-steps__line-fill" ref={fillRef} />
    </div>
  );
}

export function StepsSection({ t, locale = "en" }) {
  const sectionRef = useRef(null);
  const numerals = locale === "ar" ? ["١", "٢", "٣", "٤"] : ["1", "2", "3", "4"];

  return (
    <section
      id="steps"
      ref={sectionRef}
      className="scheme-3 bl-steps"
      style={{ paddingBlock: "var(--section-py)" }}
    >
      <div className="baheth-container">
        <div className="bl-steps__grid">
          <RevealGroup className="bl-steps__intro">
            <RevealItem hover={false}>
              <p className="bh-eyebrow">{t.steps.eyebrow}</p>
            </RevealItem>
            <RevealItem hover={false}>
              <h2 className="bl-steps__heading">{t.steps.h2}</h2>
            </RevealItem>
            <RevealItem hover={false}>
              <div className="bl-steps__cta">
                <Button variant="primary" asChild>
                  <a href={RESEARCH_TEAM_FORM_URL} target="_blank" rel="noopener noreferrer">{t.steps.cta}</a>
                </Button>
              </div>
            </RevealItem>
          </RevealGroup>

          <div className="bl-steps__timeline">
            <TimelineLine sectionRef={sectionRef} />
            <RevealGroup className="bl-steps__list">
              {t.steps.items.map((step, i) => (
                <RevealItem key={i} hover={false} className="bl-steps__row">
                  <div className="bl-steps__marker-col">
                    <div
                      className="bl-steps__marker">
                      <Icon name={STEP_ICONS[i]} size={24} />
                    </div>
                  </div>
                  <div className="bl-steps__content">
                    <h3 className="bl-steps__step-title">
                      {numerals[i]}. {step.title}
                    </h3>
                    <p className="bl-steps__step-body">{step.body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
