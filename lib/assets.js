export function asset(path) {
  return `/assets/${path}`;
}

export const SITE_NAME = "اِبْحَثْ";
export const SITE_NAME_EN = "Eb7ath";

export const IMAGES = {
  logoEn: asset("logo/English-Logo.webp"),
  logoAr: asset("logo/ArabicLogo.webp"),
  logoHeaderAr: asset("logo/Header-Logo-arabic.webp"),
  logoHeaderEn: asset("logo/Header-Logo-english.webp"),
  siteIcon: asset("logo/Site-Icon-192.png"),
  logo: asset("logo/ArabicLogo.webp"),
  homeHero2: asset("images/HeroImg2.webp"),
  homeHero3: asset("images/HeroImg3.webp"),
  homeHero4: asset("images/fgsfgs.webp"),
  homeFeatures0: asset("images/home-features-list-section-0.webp"),
  homeFeatures1: asset("images/home-features-list-section-1.webp"),
  methodologicalReview: asset("images/Review-img.webp"),
  ssrService: asset("images/MedicalStatisticalAnalysis-img.webp"),
  homeAbout: asset("images/home-about-section.webp"),
  vmvSection: asset("images/aboutus-section-image.webp"),
  homeStats0: asset("images/home-stats-section-0.webp"),
  homeStats1: asset("images/home-stats-section-1.webp"),
  vision2030: asset("images/2030-vision-img.webp"),
  servicesFeature: asset("images/services-feature-section.webp"),
  eliteMentors: asset("images/universities-img.webp"),
  qualityFilter: asset("images/journals-img.webp"),
  researchConsultations: asset("images/Research-consultations-img.webp"),
  homeResearch0: asset("images/home-research-0.webp"),
  localContext: asset("images/LocalContex-img.webp"),
  homeResearch1: asset("images/home-research-1.webp"),
  empowerment: asset("images/Empowerment-img.webp"),
  homeResearch2: asset("images/home-research-2.webp"),
  mentorDefault: `/assets/${encodeURI("doctors/doctor 1 .png")}`,
  testiMan1: asset("images/testomonials/man1.webp"),
  testiMan2: asset("images/testomonials/man2.webp"),
  testiMan3: asset("images/testomonials/man3.webp"),
  testiMan4: asset("images/testomonials/man4.webp"),
  testiMan5: asset("images/testomonials/man5-sm.webp"),
  testiWomen1: asset("images/testomonials/women1.webp"),
  testiWomen2: asset("images/testomonials/women2.webp"),
  testiWomen3: asset("images/testomonials/women3.webp"),
  testiWomen4: asset("images/testomonials/women4.webp"),
  ctaLanding: asset("images/CTAImg.webp"),
  aboutCta: asset("images/about-cta-section.webp"),
  blogNewsletter: asset("images/blog-newsletter-section.webp"),
};

export const SOCIAL_LINKS = [
  { icon: "instagram", href: "https://instagram.com/", label: "Instagram" },
  { icon: "x-social", href: "https://x.com/", label: "X" },
  { icon: "tiktok", href: "https://tiktok.com/", label: "TikTok" },
  { icon: "linkedin", href: "https://linkedin.com/", label: "LinkedIn" },
];

export const navFooter = {
  en: {
    nav: { home: "Home", about: "About us", blog: "Blog", faq: "FAQ", start: "Start" },
    footer: {
      copyright: "© 2025 Eb7ath. All rights reserved.",
      privacy: "Privacy policy",
      terms: "Terms of service",
      cookies: "Cookies settings",
    },
  },
  ar: {
    nav: { home: "الرئيسية", about: "من نحن", blog: "المدونة", faq: "الأسئلة الشائعة", start: "ابدأ" },
    footer: {
      copyright: "© 2025 اِبْحَثْ. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "شروط الخدمة",
      cookies: "إعدادات الكوكيز",
    },
  },
};
