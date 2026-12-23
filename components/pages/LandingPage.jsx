"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/buttons/Button.jsx";
import { Icon } from "@/components/icon/Icon.jsx";
import { Card } from "@/components/display/Card.jsx";
import { Badge } from "@/components/display/Badge.jsx";
import { Avatar } from "@/components/display/Avatar.jsx";
import { Accordion } from "@/components/feedback/Accordion.jsx";
import { SiteHeader } from "@/components/site/SiteHeader.jsx";
import { CtaBackground } from "@/components/site/CtaBackground.jsx";
import { responsiveImage } from "@/lib/responsiveImage";
import { SiteFooter } from "@/components/site/SiteFooter.jsx";
import { useLanguage } from "@/lib/useLanguage";
import { useCmsBlogPosts } from "@/lib/useCmsBlogPosts";
import { landingDict } from "@/lib/i18n/landing";
import { RESEARCH_TEAM_FORM_URL, WHATSAPP_URL } from "@/lib/externalLinks";
import { IMAGES } from "@/lib/assets";
import { Reveal, RevealGroup, RevealItem, scaleIn, motion } from "@/lib/motion";
import { useFitNames } from "@/lib/useFitNames";
import { CountUp } from "@/lib/CountUp";
import { StepsSection } from "@/components/sections/StepsSection.jsx";

const CARD_3 = "(max-width: 560px) 45vw, (max-width: 991px) 90vw, 30vw";
const CARD_4 = "(max-width: 991px) 45vw, 22vw";

function Stars() {
  return (
    <div className="bl-stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" fill size={22} />
      ))}
    </div>
  );
}

function VoiceCard({ v }) {
  return (
    <div className="bh-card bl-voice">
      <Stars />
      <h5 className="bl-voice__quote">{v.quote}</h5>
      <div className="bl-voice__person">
        <Avatar src={v.img} alt={v.name} initials={v.initials} size="sm" />
        <div>
          <p style={{ fontWeight: 600 }}>{v.name}</p>
          <p style={{ color: "var(--text-muted)", fontSize: "var(--text-small)" }}>{v.role}</p>
        </div>
      </div>
    </div>
  );
}

function TestimonialColumn({ voices, direction = "up" }) {
  const items = [...voices, ...voices];
  return (
    <div className={`bl-testi__track bl-testi__track--${direction}`}>
      <div className="bl-testi__col-inner">
        {items.map((v, i) => (
          <VoiceCard key={`${v.initials}-${i}`} v={v} />
        ))}
      </div>
    </div>
  );
}

export function LandingPage({ initialPostsByLocale, initialExpertsByLocale }) {
  const { lang, dir, langClass, langLabel, toggleLang, mounted } = useLanguage();
  const t = landingDict(lang, initialExpertsByLocale);
  const { posts: cmsPosts } = useCmsBlogPosts(lang, { limit: 4, initialPostsByLocale });
  const blogCards = useMemo(() => {
    if (cmsPosts.length) {
      const readMore = t.blogHome.readMore;
      return cmsPosts.map((post) => ({ ...post, readMore }));
    }
    return t.blogCards;
  }, [cmsPosts, t.blogCards, t.blogHome.readMore]);
  const allVoices = useMemo(() => [...t.voicesLeft, ...t.voicesRight], [t.voicesLeft, t.voicesRight]);
  const stackRef = useRef(null);
  const mentorsRef = useFitNames(".bl-mentor-card__name", t.projects);
  const heroImages = [IMAGES.homeHero2, IMAGES.homeHero3, IMAGES.homeHero4];
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroReady, setHeroReady] = useState(false); // other slides wait for the first paint

  useEffect(() => {
    const id = setTimeout(() => setHeroReady(true), 2500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(id);
  }, [heroImages.length]);

  const updateServices = useCallback(() => {
    const container = stackRef.current;
    if (!container) return;
    const cards = container.querySelectorAll(".bl-svc");
    if (window.matchMedia("(max-width: 991px), (max-height: 599px)").matches) {
      cards.forEach((c) => { c.style.transform = ""; });
      return;
    }
    const total = cards.length;
    const rect = container.getBoundingClientRect();
    const totalScroll = rect.height - window.innerHeight * 0.6;
    let progress = totalScroll > 0 ? -rect.top / totalScroll : 0;
    progress = Math.max(0, Math.min(1, progress));
    cards.forEach((card, i) => {
      if (i === total - 1) { card.style.transform = "scale(1)"; return; }
      const frac = 1 / total;
      let p = (progress - frac * i) / frac;
      p = Math.max(0, Math.min(1, p));
      card.style.transform = `scale(${1 - p * 0.2})`;
    });
  }, []);

  const onScroll = useCallback(() => {
    updateServices();
  }, [updateServices]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onScroll, mounted]);

  return (
    <main key={lang} className={`bl-root ${langClass}`} dir={dir} style={{ fontFamily: "var(--font-body)", color: "var(--text-body)" }}>
      <SiteHeader page="landing" active="home" lang={t} locale={lang} langLabel={langLabel} toggleLang={toggleLang} />

      <section id="top" className="scheme-1 logo-alt" style={{ position: "relative", overflow: "hidden", minHeight: "100svh", display: "flex", alignItems: "flex-end" }}>
        {heroImages.map((src, i) =>
          i === 0 || heroReady ? (
            <img
              key={src}
              src={src}
              alt=""
              fetchPriority={i === 0 ? "high" : "low"}
              className={`bl-hero-img${i === heroIndex ? " is-active" : ""}`}
            />
          ) : null
        )}
        <div className="bl-hero-shade" />
        <div key={lang} className="bl-hero-grid baheth-container" style={{ position: "relative", zIndex: 2, width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--gap-2xl)", alignItems: "end" }}>
          <div className="enter">
            <h1 style={{ color: "var(--color-white)", marginBottom: "1.75rem" }}>{t.hero.title}</h1>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <Button variant="alternate" asChild>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{t.hero.start}</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href={RESEARCH_TEAM_FORM_URL} target="_blank" rel="noopener noreferrer">{t.hero.learn}</a>
              </Button>
            </div>
          </div>
          <p className="bl-hero-grid__sub enter" style={{ color: "var(--color-white)", maxWidth: "44ch" }}>{t.hero.sub}</p>
        </div>
      </section>

      <section id="trust" className="scheme-4" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <Reveal className="bl-stats-head" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--gap-lg)", marginBottom: "var(--gap-xl)" }}>
            <h3>{t.stats.h3}</h3>
            <p>{t.stats.p}</p>
          </Reveal>
          <RevealGroup className="bl-stats">
            <RevealItem className="bl-stats__cell bl-stats__cell--tall">
              <Card className="bl-stat-card-wrap">
                <div className="bl-stat-card">
                  <CountUp value={t.stats.v1} className="bl-stat-num bl-stat-num--xl" locale={lang} />
                  <p className="bl-stat-label">{t.stats.l1}</p>
                </div>
              </Card>
            </RevealItem>
            <RevealItem className="bl-stats__cell bl-stat-media">
              <img loading="lazy" decoding="async" {...responsiveImage(IMAGES.homeStats0, CARD_3)} alt="" />
            </RevealItem>
            <RevealItem className="bl-stats__cell">
              <Card className="bl-stat-card-wrap">
                <div className="bl-stat-card">
                  <CountUp value={t.stats.v2} className="bl-stat-num bl-stat-num--lg" locale={lang} />
                  <p className="bl-stat-label">{t.stats.l2}</p>
                </div>
              </Card>
            </RevealItem>
            <RevealItem className="bl-stats__cell">
              <Card className="bl-stat-card-wrap">
                <div className="bl-stat-card">
                  <CountUp value={t.stats.v3} className="bl-stat-num bl-stat-num--lg" locale={lang} />
                  <p className="bl-stat-label">{t.stats.l3}</p>
                </div>
              </Card>
            </RevealItem>
            <RevealItem className="bl-stats__cell bl-stat-media">
              <img loading="lazy" decoding="async" {...responsiveImage(IMAGES.homeStats1, CARD_3)} alt="" />
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <section className="scheme-2 logo-alt" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <Reveal style={{ textAlign: "center", maxWidth: "48rem", margin: "0 auto var(--gap-xl)" }}>
            <p className="bh-eyebrow">{t.path.eyebrow}</p>
            <h2 style={{ margin: "1rem 0 1.25rem" }}>{t.path.h2}</h2>
            <p style={{ fontSize: "var(--text-large)", color: "var(--color-white-50)" }}>{t.path.lead}</p>
          </Reveal>
          <RevealGroup className="bl-3">
            <RevealItem>
              <Card variant="transparent">
                <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  <div className="bl-path-card__text">
                    <h3 className="bl-path-card__title">{t.path.c1title}</h3>
                    <p className="bl-path-card__body">{t.path.c1body}</p>
                  </div>
                  <img loading="lazy" decoding="async" {...responsiveImage(IMAGES.homeFeatures0, CARD_3)} alt="" style={{ marginTop: "auto", width: "100%", aspectRatio: "3/2", objectFit: "cover", display: "block" }} />
                </div>
              </Card>
            </RevealItem>
            <RevealItem>
              <Card variant="transparent">
                <div className="bl-path-card__split">
                  <div className="bl-path-card__split-text">
                    <h3 className="bl-path-card__title bl-path-card__title--sm">{t.path.c2title}</h3>
                    <p className="bl-path-card__body">{t.path.c2body}</p>
                  </div>
                  <img loading="lazy" decoding="async" {...responsiveImage(IMAGES.homeFeatures1, CARD_3)} alt="" className="bl-path-card__split-img" />
                </div>
              </Card>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <StepsSection t={t} locale={lang} />

      <section id="services" className="scheme-3" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <RevealGroup style={{ textAlign: "center", maxWidth: "48rem", margin: "0 auto var(--gap-xl)" }}>
            <RevealItem hover={false}>
              <p className="bh-eyebrow">{t.svcHead.eyebrow}</p>
            </RevealItem>
            <RevealItem hover={false}>
              <h2 style={{ margin: "1rem 0 1.25rem" }}>{t.svcHead.h2}</h2>
            </RevealItem>
            {t.svcHead.lead ? (
              <RevealItem hover={false}>
                <p style={{ fontSize: "var(--text-large)", color: "var(--text-muted)" }}>{t.svcHead.lead}</p>
              </RevealItem>
            ) : null}
          </RevealGroup>
          <div id="bl-services-stack" ref={stackRef} style={{ position: "relative" }}>
            {t.services.map((s, i) => (
              <div key={i} className="bl-svc" style={{ transformOrigin: "center top" }}>
                <Reveal variants={scaleIn} amount={0.18}>
                  <Card>
                    <div className="bl-svc-grid">
                      <motion.div
                        className="bl-svc-text"
                        initial={{ opacity: 0, x: dir === "rtl" ? 24 : -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.55, delay: 0.08, ease: [0.4, 0, 0.2, 1] }}
                      >
                        <p className="bh-eyebrow">{s.eyebrow}</p>
                        <h2 style={{ fontSize: "var(--text-h3)", margin: "0.75rem 0 1rem" }}>{s.title}</h2>
                        <p style={{ color: "var(--text-muted)" }}>{s.body}</p>
                        <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem 1rem", alignItems: "center" }}>
                          <Button variant="secondary" asChild>
                            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{s.learn}</a>
                          </Button>
                          <Button variant="primary" size="sm" asChild>
                            <a href={RESEARCH_TEAM_FORM_URL} target="_blank" rel="noopener noreferrer">{s.explore}</a>
                          </Button>
                        </div>
                      </motion.div>
                      <motion.img
                        className="bl-svc-img"
                        {...responsiveImage(s.img, "(max-width: 767px) 90vw, 45vw")} loading="lazy" decoding="async"
                        alt=""
                        initial={{ scale: 1.06 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{ duration: 0.65, delay: 0.14, ease: [0.4, 0, 0.2, 1] }}
                      />
                    </div>
                  </Card>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mentors" className="scheme-5" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <RevealGroup style={{ textAlign: "center", maxWidth: "48rem", margin: "0 auto var(--gap-xl)" }}>
            <RevealItem hover={false}>
              <p className="bh-eyebrow bl-opps-head__eyebrow">{t.oppsHead.eyebrow}</p>
            </RevealItem>
            {t.oppsHead.h2 ? (
              <RevealItem hover={false}>
                <h2 style={{ margin: "1rem 0 1.25rem" }}>{t.oppsHead.h2}</h2>
              </RevealItem>
            ) : null}
            <RevealItem hover={false}>
              <p style={{ fontSize: "var(--text-large)", color: "var(--text-muted)" }}>{t.oppsHead.lead}</p>
            </RevealItem>
          </RevealGroup>
          <div ref={mentorsRef}>
          <RevealGroup
            className="bl-mentors-grid"
            style={
              t.projects.length === 1
                ? { gridTemplateColumns: "minmax(0, 25rem)" }
                : undefined
            }
          >
            {t.projects.map((p, i) => (
              <RevealItem key={p.slug ?? i} variants={scaleIn}>
                <Card>
                  <motion.img
                    className="bh-expert-photo"
                    {...responsiveImage(p.img, CARD_4)}
                    loading="lazy"
                    decoding="async"
                    alt={p.title}
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.6, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
                  />
                  <div className="bl-mentor-card__body">
                    <h5 className="bl-mentor-card__name">{p.title}</h5>
                    <p style={{ color: "var(--text-body)", marginBottom: p.affiliation ? "0.5rem" : 0 }}>{p.body}</p>
                    {p.affiliation ? (
                      <p className="bl-mentor-card__affiliation" style={{ color: "var(--text-muted)", fontSize: "var(--text-small)", lineHeight: 1.5, margin: 0 }}>
                        {p.affiliation}
                      </p>
                    ) : null}
                    {p.tags?.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", margin: "1rem 0" }}>
                        {p.tags.map((tg, j) => (
                          <Badge key={j}>{tg}</Badge>
                        ))}
                      </div>
                    )}
                    <div className="bl-mentor-card__cta">
                      <Button variant="link" asChild>
                        <Link href={`/experts/${p.slug}`}>{t.oppsHead.view}</Link>
                      </Button>
                    </div>
                  </div>
                </Card>
              </RevealItem>
            ))}
          </RevealGroup>
          </div>
          <Reveal delay={0.1} style={{ display: "flex", justifyContent: "center", marginTop: "var(--gap-lg)" }}>
            <Button variant="primary" size="sm" asChild>
              <Link href="/experts">{t.oppsHead.viewAll}</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="scheme-3" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container">
          <RevealGroup style={{ textAlign: "center", maxWidth: "48rem", margin: "0 auto var(--gap-xl)" }}>
            <RevealItem hover={false}>
              <p className="bh-eyebrow">{t.blogHome.eyebrow}</p>
            </RevealItem>
            <RevealItem hover={false}>
              <h2 style={{ margin: "1rem 0 1.25rem" }}>{t.blogHome.h2}</h2>
            </RevealItem>
            <RevealItem hover={false}>
              <p style={{ fontSize: "var(--text-large)", color: "var(--text-muted)" }}>{t.blogHome.lead}</p>
            </RevealItem>
          </RevealGroup>
          <div className="bl-blog-grid">
            {blogCards.map((post, i) => (
              <div key={post.slug || i}>
                <Card>
                  <Link href={post.slug ? `/blog/${post.slug}` : "/blog"} className="bb-card__link">
                    <img className="bb-card__img" {...responsiveImage(post.img, "(max-width: 991px) 45vw, 30vw")} alt="" loading="lazy" decoding="async" />
                    <div className="bb-card__body">
                      <div className="bb-meta">
                        <span className="bb-meta__read">{post.read}</span>
                      </div>
                      <h3 className="bb-card__title">{post.title}</h3>
                      <p className="bb-card__excerpt">{post.excerpt}</p>
                      <span className="bh-btn bh-btn--primary bh-btn--sm">{post.readMore}</span>
                    </div>
                  </Link>
                </Card>
              </div>
            ))}
          </div>
          <Reveal delay={0.1} style={{ display: "flex", justifyContent: "center", marginTop: "var(--gap-lg)" }}>
            <Link href="/blog">
              <Button variant="primary" size="sm">{t.blogHome.cta}</Button>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="scheme-3 bl-testi-section" style={{ overflow: "hidden", paddingBlock: "var(--space-18)" }}>
        <div className="baheth-container">
          <Card>
            <div className="bl-testi">
              <Reveal className="bl-testi__intro">
                <h2 style={{ marginBottom: "0.75rem" }}>{t.testi.h2}</h2>
                <p style={{ fontSize: "var(--text-medium)", color: "var(--text-muted)" }}>{t.testi.sub}</p>
              </Reveal>
              <div className="bl-testi__tracks">
                <div className="bl-testi__right bl-testi__right--desktop">
                  <TestimonialColumn voices={t.voicesLeft} direction="up" />
                  <TestimonialColumn voices={t.voicesRight} direction="down" />
                </div>
                <div className="bl-testi__right bl-testi__right--mobile">
                  <TestimonialColumn voices={allVoices} direction="up" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="bl-cta-section bl-cta">
        <CtaBackground src={IMAGES.ctaLanding} />
        <div className="bl-cta__overlay" aria-hidden="true" />
        <Reveal className="bl-cta__content" variants={scaleIn}>
          <h2 className="bl-cta__title">{t.cta.h2}</h2>
          <p className="bl-cta__lead">{t.cta.lead}</p>
          <Button variant="alternate" asChild>
            <a href={RESEARCH_TEAM_FORM_URL} target="_blank" rel="noopener noreferrer">{t.cta.signup}</a>
          </Button>
        </Reveal>
      </section>

      <section id="faq" className="scheme-3" style={{ paddingBlock: "var(--section-py)" }}>
        <div className="baheth-container" style={{ maxWidth: "48rem" }}>
          <Reveal style={{ textAlign: "center", marginBottom: "var(--gap-xl)" }}>
            <h2 style={{ marginBottom: "1.25rem" }}>{t.faqHead.h2}</h2>
            <p style={{ fontSize: "var(--text-large)", color: "var(--text-muted)" }}>{t.faqHead.lead}</p>
          </Reveal>
          <Reveal>
            <Accordion items={t.faqItems} type="single" />
          </Reveal>
          <Reveal style={{ textAlign: "center", marginTop: "var(--gap-xl)" }}>
            <h4 style={{ marginBottom: "1.5rem" }}>{t.faqHead.more}</h4>
            <Button variant="secondary" asChild>
              <Link href="/faq">{t.faqHead.contact}</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <SiteFooter footer={{ ...t.footer, nav: t.nav }} locale={lang} />
    </main>
  );
}
