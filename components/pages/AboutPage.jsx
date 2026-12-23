"use client";

import { Button } from "@/components/buttons/Button.jsx";
import { Icon } from "@/components/icon/Icon.jsx";
import { SiteHeader } from "@/components/site/SiteHeader.jsx";
import { CtaBackground } from "@/components/site/CtaBackground.jsx";
import { responsiveImage } from "@/lib/responsiveImage";
import { SiteFooter } from "@/components/site/SiteFooter.jsx";
import { useLanguage } from "@/lib/useLanguage";
import { aboutDict } from "@/lib/i18n/about";
import { RESEARCH_TEAM_FORM_URL } from "@/lib/externalLinks";
import { IMAGES } from "@/lib/assets";
import { Reveal, RevealGroup, RevealItem, scaleIn, motion, fadeUp } from "@/lib/motion";

export function AboutPage() {
  const { lang, dir, langClass, langLabel, toggleLang } = useLanguage();
  const t = aboutDict(lang);

  return (
    <main key={lang} className={`ba-root ${langClass}`} dir={dir} style={{ fontFamily: "var(--font-body)", color: "var(--text-body)" }}>
      <SiteHeader page="about" active="about" lang={t} locale={lang} langLabel={langLabel} toggleLang={toggleLang} />

      <section className="scheme-4 ba-vmv-section" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <div className="ba-vmv">
            <div className="ba-vmv__header enter">
              <p className="bh-eyebrow">{t.vmv.tagline}</p>
              <h2 className="ba-vmv__title">{t.vmv.heading}</h2>
              <p className="ba-vmv__lead">{t.vmv.description}</p>
            </div>

            <div className="ba-vmv__layout">
              <RevealGroup className="ba-vmv__cards">
                <RevealItem hover={false} className="ba-vmv__featured">
                  <img
                    className="ba-vmv__featured-img"
                    {...responsiveImage(t.vmv.cardBig.image, "(max-width: 767px) 90vw, 45vw")}
                    alt=""
                  />
                  <div className="ba-vmv__featured-body">
                    <p className="ba-vmv__card-tag">{t.vmv.cardBig.tagline}</p>
                    <h3 className="ba-vmv__card-title">{t.vmv.cardBig.heading}</h3>
                    <ul className="ba-vmv__values-list">
                      {t.vmv.cardBig.items.map((item, i) => (
                        <li key={i}>
                          <strong>{item.title}:</strong> {item.body}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>

                {t.vmv.sections.map((section, i) => (
                  <RevealItem key={i} hover={false} className="ba-vmv__card">
                    <div className="ba-vmv__card-body">
                      <div className="ba-vmv__icon">
                        <Icon name={section.icon} size={48} />
                      </div>
                      <h3 className="ba-vmv__card-title">{section.heading}</h3>
                      <p className="ba-vmv__card-desc">{section.description}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </div>
      </section>

      <section id="ba-why" className="scheme-2 logo-alt" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <Reveal style={{ textAlign: "center", maxWidth: "48rem", margin: "0 auto var(--gap-xl)" }}>
            <p className="bh-eyebrow">{t.why.eyebrow}</p>
            <h2 style={{ margin: "1rem 0 1.25rem" }}>{t.why.h2}</h2>
            {t.why.lead ? (
              <p style={{ fontSize: "var(--text-large)", color: "var(--color-white-50)" }}>{t.why.lead}</p>
            ) : null}
          </Reveal>
          <RevealGroup className="ba-why">
            {t.whyCards.map((c, i) => (
              <motion.div key={i} className="ba-why__card" variants={fadeUp}>
                <img {...responsiveImage(c.img, "(max-width: 599px) 90vw, (max-width: 991px) 45vw, 30vw")} alt="" loading="lazy" decoding="async" />
                <div className="ba-why__scrim" />
                <div className="ba-why__body">
                  <p style={{ fontWeight: 600, color: "var(--color-white)", marginBottom: "0.5rem" }}>{c.eyebrow}</p>
                  <h3 style={{ fontSize: "var(--text-h4)", color: "var(--color-white)" }}>{c.title}</h3>
                  <div className="ba-why__more">
                    <p style={{ color: "var(--color-white)", marginTop: "1.25rem" }}>{c.body}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bl-cta-section bl-cta">
        <CtaBackground src={IMAGES.aboutCta} />
        <div className="bl-cta__overlay" aria-hidden="true" />
        <Reveal className="bl-cta__content" variants={scaleIn}>
          <h2 className="bl-cta__title">{t.cta.h2}</h2>
          <p className="bl-cta__lead">{t.cta.lead}</p>
          <Button variant="alternate" asChild>
            <a href={RESEARCH_TEAM_FORM_URL} target="_blank" rel="noopener noreferrer">{t.cta.btn}</a>
          </Button>
        </Reveal>
      </section>

      <SiteFooter footer={{ ...t.footer, nav: t.nav }} locale={lang} />
    </main>
  );
}
