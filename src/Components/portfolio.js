import { useState, useEffect, useRef } from "react";

const EMAIL = "alex.morgan@example.com";

/* ─── GLOBAL STYLES ─── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap');

:root {
  --purple: #7C3AED;
  --purple-mid: #9D6EF5;
  --purple-light: #C4B5FD;
  --purple-pale: #EDE9FE;
  --accent: #F59E0B;
  --teal: #06B6D4;
  --green: #10B981;
  --dark: #1A1035;
  --mid: #4B4568;
  --muted: #8B85A8;
  --bg: #FAFAFE;
  --white: #FFFFFF;
  --card-shadow: 0 8px 40px rgba(124,58,237,0.10);
  --radius: 20px;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--dark); overflow-x: hidden; }
h1,h2,h3,h4,h5 { font-family: 'Sora', sans-serif; }

@keyframes floaty {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}
@keyframes morphBlob {
  0%,100% { border-radius: 60% 40% 50% 50% / 60% 50% 50% 40%; }
  33%      { border-radius: 40% 60% 60% 40% / 40% 60% 40% 60%; }
  66%      { border-radius: 50% 50% 40% 60% / 50% 40% 60% 50%; }
}
@keyframes morphBlob2 {
  0%,100% { border-radius: 40% 60% 50% 50% / 50% 60% 40% 50%; }
  33%      { border-radius: 60% 40% 40% 60% / 60% 40% 60% 40%; }
  66%      { border-radius: 50% 50% 60% 40% / 40% 60% 50% 60%; }
}

/* NAV */
.pf-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 60px;
  background: rgba(250,250,254,0.88);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(124,58,237,0.06);
  transition: box-shadow .3s;
}
.pf-nav.scrolled { box-shadow: 0 4px 30px rgba(124,58,237,0.09); }
.pf-nav-logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.pf-nav-logo .logo-icon { width: 38px; height: 38px; background: var(--purple); border-radius: 10px; display: grid; place-items: center; }
.pf-nav-logo span { font-family: 'Sora', sans-serif; font-weight: 700; font-size: 1.05rem; color: var(--dark); }
.pf-nav-links { display: flex; gap: 32px; list-style: none; }
.pf-nav-links button {
  background: none; border: none; cursor: pointer;
  color: var(--mid); font-size: .9rem; font-weight: 500;
  font-family: 'DM Sans', sans-serif; transition: color .2s; position: relative; padding: 0;
}
.pf-nav-links button::after {
  content: ''; position: absolute; bottom: -3px; left: 0; right: 0;
  height: 2px; background: var(--purple); border-radius: 2px; transform: scaleX(0); transition: transform .25s;
}
.pf-nav-links button:hover, .pf-nav-links button.active { color: var(--purple); }
.pf-nav-links button:hover::after, .pf-nav-links button.active::after { transform: scaleX(1); }

.blob { position: absolute; border-radius: 50%; filter: blur(70px); pointer-events: none; z-index: 0; }

.float-icon {
  position: absolute; background: var(--white); border-radius: 16px;
  box-shadow: 0 8px 32px rgba(124,58,237,0.14);
  display: flex; align-items: center; justify-content: center;
  animation: floaty 4s ease-in-out infinite; z-index: 3; pointer-events: none;
}

/* HERO */
.pf-hero { min-height: 100vh; display: flex; align-items: center; padding-top: 90px; background: var(--white); position: relative; overflow: hidden; }
.pf-hero-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 60px; padding: 60px 0 80px; }
.pf-hero-text { position: relative; z-index: 2; }
.pf-tag { display: inline-flex; align-items: center; gap: 8px; background: var(--purple-pale); color: var(--purple); padding: 6px 16px; border-radius: 999px; font-size: .82rem; font-weight: 600; letter-spacing: .04em; margin-bottom: 24px; }
.pf-tag::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: var(--purple); display: block; }
.pf-hero-text h1 { font-size: clamp(2.4rem, 4.5vw, 3.8rem); font-weight: 800; line-height: 1.1; color: var(--dark); margin-bottom: 16px; }
.pf-hero-text h1 span { color: var(--purple); display: block; }
.pf-subtitle { font-size: 1.1rem; color: var(--purple); font-weight: 600; margin-bottom: 16px; font-family: 'Sora', sans-serif; }
.pf-hero-text p { color: var(--mid); line-height: 1.75; font-size: .97rem; max-width: 420px; margin-bottom: 36px; }
.pf-btns { display: flex; gap: 16px; flex-wrap: wrap; }

.btn-primary { background: var(--purple); color: white; padding: 14px 32px; border-radius: 50px; font-family: 'Sora', sans-serif; font-weight: 600; font-size: .92rem; text-decoration: none; border: none; cursor: pointer; transition: transform .2s, box-shadow .2s; box-shadow: 0 8px 24px rgba(124,58,237,0.35); display: inline-block; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(124,58,237,0.45); }
.btn-outline { background: transparent; color: var(--dark); padding: 13px 30px; border-radius: 50px; border: 1.5px solid rgba(26,16,53,0.15); font-family: 'Sora', sans-serif; font-weight: 600; font-size: .92rem; text-decoration: none; cursor: pointer; transition: border-color .2s, color .2s, transform .2s; display: inline-block; }
.btn-outline:hover { border-color: var(--purple); color: var(--purple); transform: translateY(-2px); }

.pf-hero-visual { position: relative; height: 520px; }
.hero-blob-bg { position: absolute; right: -20px; bottom: 0; width: 400px; height: 440px; background: linear-gradient(145deg, #C4B5FD 0%, #DDD6FE 40%, #FDE68A 80%, #FEF3C7 100%); animation: morphBlob 8s ease-in-out infinite; }
.avatar-placeholder { position: absolute; bottom: 0; right: 20px; z-index: 2; width: 340px; height: 420px; background: linear-gradient(160deg, #E0D7FF 0%, #C4B5FD 100%); border-radius: 50% 50% 40% 40% / 40% 40% 30% 30%; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; }
.avatar-silhouette { width: 280px; height: 380px; background: linear-gradient(160deg, #7C3AED 0%, #5B21B6 100%); border-radius: 50% 50% 30% 30% / 40% 40% 20% 20%; position: relative; bottom: -20px; }
.avatar-silhouette::before { content: ''; position: absolute; top: -50px; left: 50%; transform: translateX(-50%); width: 90px; height: 90px; border-radius: 50%; background: linear-gradient(145deg, #A78BFA, #7C3AED); box-shadow: 0 8px 24px rgba(124,58,237,0.4); }

.social-bar { display: flex; gap: 12px; margin-top: 36px; }
.social-btn { width: 38px; height: 38px; border-radius: 10px; background: var(--white); border: 1.5px solid rgba(124,58,237,0.12); display: flex; align-items: center; justify-content: center; color: var(--mid); text-decoration: none; cursor: pointer; transition: background .2s, color .2s, border-color .2s, transform .2s; }
.social-btn:hover { background: var(--purple); color: white; border-color: var(--purple); transform: translateY(-2px); }

/* ABOUT */
.pf-about { padding: 100px 0; background: var(--bg); position: relative; overflow: hidden; }
.pf-about-grid { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 80px; }
.about-blob-bg { position: absolute; left: -20px; top: 20px; width: 380px; height: 420px; background: linear-gradient(145deg, #C4B5FD 0%, #DDD6FE 50%, #FDE68A 100%); animation: morphBlob2 10s ease-in-out infinite; }
.about-avatar { position: absolute; left: 10px; top: 30px; z-index: 2; width: 360px; height: 390px; background: linear-gradient(155deg, #E0D7FF, #C4B5FD); border-radius: 50% 50% 40% 40% / 45% 45% 35% 35%; overflow: hidden; display: flex; align-items: flex-end; justify-content: center; }
.about-silhouette { width: 270px; height: 340px; background: linear-gradient(155deg, #8B5CF6, #6D28D9); border-radius: 50% 50% 30% 30% / 40% 40% 20% 20%; position: relative; bottom: -10px; }
.about-silhouette::before { content: ''; position: absolute; top: -45px; left: 50%; transform: translateX(-50%); width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(145deg, #A78BFA, #7C3AED); }
.about-visual { position: relative; height: 480px; }
.about-text h2 { font-size: 2rem; font-weight: 800; margin-bottom: 6px; }
.about-text h2 span { color: var(--purple); }
.role-label { font-size: 1.05rem; color: var(--purple); font-weight: 600; margin-bottom: 18px; font-family: 'Sora', sans-serif; }
.about-text p { color: var(--mid); line-height: 1.8; font-size: .95rem; margin-bottom: 16px; }
.skills-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.skill-chip { padding: 5px 14px; background: var(--purple-pale); color: var(--purple); border-radius: 999px; font-size: .8rem; font-weight: 600; border: 1px solid var(--purple-light); transition: background .2s, color .2s; cursor: default; }
.skill-chip:hover { background: var(--purple); color: white; }
.stat-cards-row { display: flex; gap: 16px; margin-top: 28px; }
.stat-card { flex: 1; background: var(--white); border-radius: 16px; padding: 20px 18px; box-shadow: var(--card-shadow); text-align: center; border: 1px solid rgba(124,58,237,0.07); transition: transform .2s; }
.stat-card:hover { transform: translateY(-4px); }
.stat-card .num { font-family: 'Sora', sans-serif; font-size: 1.7rem; font-weight: 800; color: var(--dark); line-height: 1; }
.stat-card .label { font-size: .78rem; color: var(--muted); margin-top: 6px; line-height: 1.4; }

/* PORTFOLIO */
.pf-portfolio { padding: 100px 0; background: var(--white); position: relative; overflow: hidden; }
.section-header { text-align: center; margin-bottom: 56px; }
.section-header h2 { font-size: 2.2rem; font-weight: 800; margin-bottom: 10px; }
.section-header p { color: var(--muted); font-size: .97rem; }
.section-tag { display: inline-block; background: var(--purple-pale); color: var(--purple); padding: 4px 16px; border-radius: 999px; font-size: .8rem; font-weight: 600; letter-spacing: .04em; margin-bottom: 14px; }
.projects-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
.project-card { background: var(--white); border-radius: var(--radius); box-shadow: var(--card-shadow); border: 1px solid rgba(124,58,237,0.07); overflow: hidden; transition: transform .2s, box-shadow .2s; }
.project-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(124,58,237,0.16); }
.project-thumb { height: 180px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.thumb-bg { position: absolute; inset: 0; }
.thumb-icon { position: relative; z-index: 1; font-size: 3rem; }
.browser-bar { position: absolute; top: 0; left: 0; right: 0; height: 28px; background: rgba(255,255,255,0.15); display: flex; align-items: center; gap: 5px; padding: 0 12px; backdrop-filter: blur(4px); z-index: 2; }
.project-body { padding: 20px; }
.project-body h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; }
.project-body p { color: var(--muted); font-size: .83rem; line-height: 1.6; margin-bottom: 14px; }
.tag-row { display: flex; flex-wrap: wrap; gap: 6px; }
.tag-chip { padding: 3px 10px; border-radius: 999px; font-size: .74rem; font-weight: 600; background: var(--purple-pale); color: var(--purple); }
.tag-chip.teal  { background: #ECFEFF; color: #0E7490; }
.tag-chip.green { background: #ECFDF5; color: #059669; }
.tag-chip.amber { background: #FFFBEB; color: #B45309; }
.tag-chip.pink  { background: #FDF2F8; color: #BE185D; }
.portfolio-footer { text-align: center; margin-top: 40px; }

/* ═══ PRICING ═══ */
.pf-pricing { padding: 100px 0; background: var(--bg); position: relative; overflow: hidden; }
.pricing-categories { display: flex; flex-direction: column; gap: 52px; }
.pricing-category-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
.pricing-cat-emoji { width: 50px; height: 50px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0; }
.pricing-category-header h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: 3px; }
.pricing-category-header p { font-size: .84rem; color: var(--muted); line-height: 1.5; }

.pricing-row { display: grid; gap: 16px; }
.pricing-row.cols-3 { grid-template-columns: repeat(3,1fr); }
.pricing-row.cols-2 { grid-template-columns: repeat(2,1fr); }
.pricing-row.cols-1 { grid-template-columns: 1fr; }

.pricing-card {
  background: var(--white); border-radius: 18px; border: 1.5px solid rgba(124,58,237,0.08);
  box-shadow: var(--card-shadow); padding: 24px 22px;
  position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px;
  transition: transform .22s, box-shadow .22s, border-color .22s;
}
.pricing-card:hover { transform: translateY(-5px); box-shadow: 0 20px 56px rgba(124,58,237,0.14); border-color: rgba(124,58,237,0.22); }
.pricing-card.featured { border-color: var(--purple); background: linear-gradient(155deg,#FAFAFE 0%,#F3EEFF 100%); }
.pricing-card.featured::after {
  content: 'Popular'; position: absolute; top: 14px; right: 14px;
  background: var(--purple); color: white; font-size: .68rem; font-weight: 700; letter-spacing: .07em;
  padding: 3px 10px; border-radius: 999px; font-family: 'Sora', sans-serif;
}
.pricing-card-accent { position: absolute; top: 0; left: 0; right: 0; height: 3px; }
.pricing-card-name { font-family: 'Sora', sans-serif; font-size: .95rem; font-weight: 700; color: var(--dark); margin-top: 4px; }
.pricing-card-desc { font-size: .82rem; color: var(--muted); line-height: 1.55; }
.pricing-card-price { font-family: 'Sora', sans-serif; font-size: 1.2rem; font-weight: 800; color: var(--purple); margin-top: auto; padding-top: 8px; }
.pricing-card-price .unit { font-size: .76rem; font-weight: 500; color: var(--muted); }

/* maintenance */
.pricing-maintenance {
  background: linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%);
  border-radius: 18px; padding: 28px 32px;
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;
  box-shadow: 0 12px 40px rgba(124,58,237,0.30);
}
.pricing-maintenance .m-left h4 { font-size: 1.05rem; font-weight: 700; color: white; margin-bottom: 6px; }
.pricing-maintenance .m-left p { font-size: .83rem; color: rgba(255,255,255,0.68); line-height: 1.55; }
.m-dots { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.m-dot { background: rgba(255,255,255,0.14); color: rgba(255,255,255,0.85); padding: 4px 12px; border-radius: 999px; font-size: .75rem; font-weight: 500; }
.pricing-maintenance .m-right { text-align: right; }
.pricing-maintenance .m-price { font-family: 'Sora', sans-serif; font-size: 1.6rem; font-weight: 800; color: white; }
.pricing-maintenance .m-unit { font-size: .8rem; color: rgba(255,255,255,0.58); }

/* pricing CTA */
.pricing-cta-box {
  margin-top: 64px; border-radius: 24px; padding: 56px 48px; text-align: center;
  background: linear-gradient(135deg, #1A1035 0%, #2D1B6E 100%);
  position: relative; overflow: hidden;
  box-shadow: 0 24px 64px rgba(26,16,53,0.25);
}
.pricing-cta-box .cta-glow {
  position: absolute; width: 500px; height: 500px; border-radius: 50%;
  background: radial-gradient(circle, rgba(124,58,237,0.28) 0%, transparent 70%);
  top: -140px; left: 50%; transform: translateX(-50%); pointer-events: none;
}
.pricing-cta-box .cta-dots {
  position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 28px 28px;
}
.pricing-cta-box h3 { font-size: 1.8rem; font-weight: 800; color: white; margin-bottom: 12px; position: relative; }
.pricing-cta-box > p { color: rgba(255,255,255,0.62); font-size: .97rem; line-height: 1.75; max-width: 500px; margin: 0 auto 36px; position: relative; }
.pricing-cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; position: relative; }
.btn-white { background: white; color: var(--purple); padding: 14px 34px; border-radius: 50px; font-family: 'Sora', sans-serif; font-weight: 700; font-size: .92rem; text-decoration: none; border: none; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.22); transition: transform .2s, box-shadow .2s; display: inline-block; }
.btn-white:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(0,0,0,0.30); }
.btn-ghost { background: transparent; color: white; padding: 13px 32px; border-radius: 50px; border: 1.5px solid rgba(255,255,255,0.28); font-family: 'Sora', sans-serif; font-weight: 600; font-size: .92rem; text-decoration: none; cursor: pointer; transition: border-color .2s, background .2s, transform .2s; display: inline-block; }
.btn-ghost:hover { border-color: white; background: rgba(255,255,255,0.08); transform: translateY(-2px); }

/* CONTACT */
.pf-contact { padding: 100px 0; background: var(--white); position: relative; overflow: hidden; }
.contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; margin-top: 48px; }
.contact-text p { color: var(--mid); line-height: 1.8; font-size: .95rem; margin-bottom: 32px; }
.contact-items { display: flex; flex-direction: column; gap: 18px; }
.contact-item { display: flex; align-items: center; gap: 16px; }
.ci-icon { width: 46px; height: 46px; border-radius: 12px; background: var(--purple-pale); color: var(--purple); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.ci-label { font-size: .78rem; color: var(--muted); }
.ci-value { font-weight: 600; font-size: .92rem; color: var(--dark); }
.contact-form-card { background: var(--white); border-radius: var(--radius); padding: 36px; box-shadow: var(--card-shadow); border: 1px solid rgba(124,58,237,0.07); }
.contact-form-card h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: 20px; }
.form-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
.form-group label { font-size: .8rem; color: var(--mid); font-weight: 500; }
.form-group input, .form-group textarea { padding: 13px 16px; border-radius: 12px; border: 1.5px solid rgba(124,58,237,0.12); background: var(--white); font-family: 'DM Sans', sans-serif; font-size: .93rem; color: var(--dark); outline: none; transition: border-color .2s, box-shadow .2s; resize: none; }
.form-group input::placeholder, .form-group textarea::placeholder { color: #BDB8D0; }
.form-group input:focus, .form-group textarea:focus { border-color: var(--purple); box-shadow: 0 0 0 4px rgba(124,58,237,0.08); }
.success-msg { padding: 12px 18px; background: #ECFDF5; color: #065F46; border-radius: 10px; border: 1px solid #A7F3D0; font-size: .88rem; font-weight: 500; margin-bottom: 14px; }

/* FOOTER */
.pf-footer { background: var(--dark); color: rgba(255,255,255,0.55); padding: 36px 0; }
.footer-inner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
.footer-logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.footer-logo .logo-icon { width: 34px; height: 34px; border-radius: 9px; background: var(--purple); display: grid; place-items: center; }
.footer-logo span { font-family: 'Sora', sans-serif; font-weight: 700; font-size: .95rem; color: white; }
.pf-footer p { font-size: .82rem; }
.footer-social { display: flex; gap: 10px; }
.footer-social-btn { width: 36px; height: 36px; border-radius: 9px; background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.5); display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; text-decoration: none; transition: background .2s, color .2s; }
.footer-social-btn:hover { background: var(--purple); color: white; }

/* REVEAL */
.reveal { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal.d1 { transition-delay: .1s; }
.reveal.d2 { transition-delay: .2s; }
.reveal.d3 { transition-delay: .3s; }
.reveal.d4 { transition-delay: .4s; }

.pf-container { max-width: 1160px; margin: 0 auto; padding: 0 40px; }

/* RESPONSIVE */
@media (max-width: 1024px) {
  .pricing-row.cols-3 { grid-template-columns: repeat(2,1fr); }
}
@media (max-width: 900px) {
  .pf-nav { padding: 16px 20px; }
  .pf-nav-links { display: none; }
  .pf-hero-grid, .pf-about-grid, .contact-grid { grid-template-columns: 1fr; gap: 40px; }
  .pf-hero-visual { height: 300px; }
  .hero-blob-bg { width: 300px; height: 340px; }
  .avatar-placeholder { width: 260px; height: 320px; }
  .avatar-silhouette { width: 210px; height: 280px; }
  .about-visual { height: 320px; }
  .about-blob-bg { width: 300px; height: 330px; }
  .about-avatar { width: 280px; height: 310px; }
  .projects-grid { grid-template-columns: 1fr 1fr; }
  .pf-container { padding: 0 20px; }
  .pricing-cta-box { padding: 36px 24px; }
  .pricing-maintenance { flex-direction: column; }
  .pricing-maintenance .m-right { text-align: left; }
}
@media (max-width: 640px) {
  .projects-grid { grid-template-columns: 1fr; }
  .pricing-row.cols-3, .pricing-row.cols-2 { grid-template-columns: 1fr; }
}

/* ═══ RESOURCES ═══ */
@keyframes resShimmer {
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
}

/* ── section wrapper ── */
.pf-resources {
  padding: 100px 0 80px;
  background: linear-gradient(180deg, #100928 0%, #1E0F45 40%, #0D1B3E 100%);
  position: relative; overflow: hidden;
}
/* subtle grid texture */
.pf-resources::before {
  content: '';
  position: absolute; inset: 0; pointer-events: none; z-index: 0;
  background-image:
    linear-gradient(rgba(196,181,253,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,181,253,0.04) 1px, transparent 1px);
  background-size: 48px 48px;
}
/* top fade-in from light section */
.pf-resources::after {
  content: '';
  position: absolute; top: 0; left: 0; right: 0; height: 80px; pointer-events: none; z-index: 1;
  background: linear-gradient(to bottom, var(--bg), transparent);
}

.pf-resources .section-header { position: relative; z-index: 2; }
.pf-resources .section-header h2 { color: white; }
.pf-resources .section-header p  { color: rgba(255,255,255,0.5); }
.pf-resources .section-tag {
  background: rgba(196,181,253,0.12); color: var(--purple-light);
  border: 1px solid rgba(196,181,253,0.22);
}

/* ── stat bar ── */
.res-stat-bar {
  display: flex; justify-content: center; gap: 0;
  margin: 0 auto 52px; max-width: 560px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(196,181,253,0.14);
  border-radius: 16px; overflow: hidden;
  position: relative; z-index: 2;
}
.res-stat-item {
  flex: 1; padding: 20px 24px; text-align: center;
  border-right: 1px solid rgba(196,181,253,0.1);
}
.res-stat-item:last-child { border-right: none; }
.res-stat-num {
  font-family: 'Sora', sans-serif; font-size: 1.5rem; font-weight: 800;
  color: white; line-height: 1;
}
.res-stat-lbl {
  font-size: .74rem; color: rgba(255,255,255,0.38); margin-top: 5px; letter-spacing: .02em;
}

/* ── card grid ── */
.res-grid {
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 20px; position: relative; z-index: 2;
}

/* ── individual card ── */
.res-card {
  border-radius: 20px; overflow: hidden;
  border: 1px solid rgba(196,181,253,0.12);
  background: rgba(255,255,255,0.035);
  backdrop-filter: blur(20px);
  display: flex; flex-direction: column;
  transition: transform .28s cubic-bezier(.4,0,.2,1),
              box-shadow .28s, border-color .28s;
  position: relative;
}
.res-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 32px 72px rgba(0,0,0,0.55), 0 0 0 1px rgba(196,181,253,0.25);
  border-color: rgba(196,181,253,0.3);
}

/* left glow stripe */
.res-card-stripe {
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px; border-radius: 0;
}

/* ── diagram preview ── */
.res-preview {
  height: 220px; display: flex; align-items: center; justify-content: center;
  padding: 24px 28px; position: relative; overflow: hidden;
  border-bottom: 1px solid rgba(196,181,253,0.07);
}
.res-preview-glow {
  position: absolute; width: 280px; height: 280px; border-radius: 50%;
  filter: blur(60px); pointer-events: none; top: -60px; left: 50%;
  transform: translateX(-50%); opacity: .22;
}
.res-preview svg { width: 100%; height: auto; max-width: 300px; }

/* badges row inside preview */
.res-badges {
  position: absolute; top: 14px; left: 14px;
  display: flex; gap: 6px; align-items: center;
}
.res-free-badge {
  background: linear-gradient(135deg, #F59E0B, #D97706);
  color: white; font-family: 'Sora', sans-serif;
  font-size: .64rem; font-weight: 800; letter-spacing: .09em;
  padding: 3px 10px; border-radius: 999px;
  box-shadow: 0 3px 10px rgba(245,158,11,0.45);
}
.res-new-badge {
  background: rgba(16,185,129,0.2); color: #34D399;
  border: 1px solid rgba(52,211,153,0.25);
  font-family: 'Sora', sans-serif;
  font-size: .64rem; font-weight: 700; letter-spacing: .06em;
  padding: 3px 9px; border-radius: 999px;
}
.res-dl-bubble {
  position: absolute; top: 14px; right: 14px;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12);
  border-radius: 999px; padding: 3px 10px;
  font-size: .72rem; color: rgba(255,255,255,0.5);
  display: flex; align-items: center; gap: 5px;
}
.res-dl-bubble strong { color: white; font-family: 'Sora', sans-serif; font-weight: 700; }

/* ── body ── */
.res-body {
  padding: 22px 24px 24px;
  flex: 1; display: flex; flex-direction: column; gap: 0;
}
.res-type {
  font-size: .68rem; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: var(--purple-light); margin-bottom: 6px;
}
.res-title {
  font-family: 'Sora', sans-serif; font-size: 1.12rem; font-weight: 800;
  color: white; line-height: 1.28; margin-bottom: 10px;
}
.res-desc {
  font-size: .85rem; color: rgba(255,255,255,0.48); line-height: 1.72;
  margin-bottom: 20px;
}

/* divider */
.res-divider {
  height: 1px; background: rgba(196,181,253,0.08); margin-bottom: 18px;
}

/* includes grid */
.res-includes { margin-bottom: 20px; }
.res-includes-label {
  font-size: .67rem; font-weight: 700; letter-spacing: .1em;
  text-transform: uppercase; color: rgba(255,255,255,0.25);
  margin-bottom: 12px; display: flex; align-items: center; gap: 8px;
}
.res-includes-label::after {
  content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.06);
}
.res-includes-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px;
}
.res-include-item {
  display: flex; align-items: flex-start; gap: 8px;
  font-size: .79rem; color: rgba(255,255,255,0.62); line-height: 1.4;
}
.res-include-check {
  width: 16px; height: 16px; border-radius: 5px; flex-shrink: 0;
  background: rgba(124,58,237,0.25); border: 1px solid rgba(196,181,253,0.2);
  display: grid; place-items: center; margin-top: 1px;
}
.res-include-check svg { width: 9px; height: 9px; }

/* meta chips row */
.res-meta {
  display: flex; align-items: center; gap: 8px;
  flex-wrap: wrap; margin-bottom: 20px; margin-top: auto;
}
.res-meta-chip {
  display: flex; align-items: center; gap: 5px;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.09);
  border-radius: 999px; padding: 4px 11px;
  font-size: .72rem; color: rgba(255,255,255,0.45); font-weight: 500;
}

/* download button */
.res-download-btn {
  width: 100%; padding: 14px; border-radius: 13px; border: none;
  cursor: pointer; font-family: 'Sora', sans-serif; font-size: .88rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center; gap: 9px;
  transition: transform .2s, box-shadow .2s, opacity .2s;
  letter-spacing: .01em;
}
.res-download-btn:disabled { opacity: .6; cursor: not-allowed; transform: none !important; }
.res-download-btn:not(:disabled):hover { transform: translateY(-2px); }
.res-download-btn.primary {
  background: linear-gradient(135deg, var(--purple) 0%, #9D6EF5 100%);
  color: white; box-shadow: 0 8px 28px rgba(124,58,237,0.45);
}
.res-download-btn.primary:not(:disabled):hover { box-shadow: 0 14px 36px rgba(124,58,237,0.6); }
.res-download-btn.secondary {
  background: linear-gradient(135deg, #0E7490 0%, #0284C7 100%);
  color: white; box-shadow: 0 8px 28px rgba(14,116,144,0.45);
}
.res-download-btn.secondary:not(:disabled):hover { box-shadow: 0 14px 36px rgba(14,116,144,0.6); }
.res-download-btn.downloaded {
  background: linear-gradient(135deg, #059669, #065F46) !important;
  box-shadow: 0 8px 24px rgba(5,150,105,0.4) !important;
}
.res-download-btn.loading-btn {
  background: rgba(255,255,255,0.08) !important;
  box-shadow: none !important; color: rgba(255,255,255,0.5) !important;
  background-image: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%) !important;
  background-size: 600px 100% !important;
  animation: resShimmer 1.4s linear infinite !important;
}

/* bottom CTA */
.res-bottom-cta {
  margin-top: 56px; text-align: center; position: relative; z-index: 2;
}
.res-bottom-cta-inner {
  display: inline-flex; flex-direction: column; align-items: center; gap: 20px;
  padding: 40px 48px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(196,181,253,0.12);
  border-radius: 22px;
  max-width: 520px; width: 100%;
}
.res-bottom-cta h3 {
  font-family: 'Sora', sans-serif; font-size: 1.15rem; font-weight: 800; color: white;
}
.res-bottom-cta p {
  color: rgba(255,255,255,0.42); font-size: .88rem; line-height: 1.72; margin: 0;
}
.res-more-btn {
  display: inline-flex; align-items: center; gap: 9px;
  background: var(--purple); border: none;
  color: white; padding: 13px 30px; border-radius: 50px;
  font-family: 'Sora', sans-serif; font-size: .86rem; font-weight: 700;
  cursor: pointer; text-decoration: none;
  box-shadow: 0 8px 24px rgba(124,58,237,0.4);
  transition: transform .2s, box-shadow .2s;
}
.res-more-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(124,58,237,0.55); }

/* responsive */
@media (max-width: 900px) {
  .res-grid { grid-template-columns: 1fr; }
  .pf-resources { padding: 72px 0 60px; }
  .res-stat-bar { margin-bottom: 36px; }
  .res-bottom-cta-inner { padding: 28px 24px; }
}
@media (max-width: 600px) {
  .res-stat-bar { flex-direction: column; border-radius: 14px; }
  .res-stat-item { border-right: none; border-bottom: 1px solid rgba(196,181,253,0.1); }
  .res-stat-item:last-child { border-bottom: none; }
  .res-includes-grid { grid-template-columns: 1fr; }
  .res-preview { height: 180px; padding: 16px; }
  .res-body { padding: 18px 18px 20px; }
}
`;

/* ─── ICONS ─── */
const Icons = {
  Logo: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  ),
  GitHub: () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  ),
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Mail: ({ size = 17 }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="2,4 12,13 22,4"/>
    </svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Code: () => (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Database: () => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#10B981" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5v6c0 1.657 4.03 3 9 3s9-1.343 9-3V5"/>
      <path d="M3 11v6c0 1.657 4.03 3 9 3s9-1.343 9-3v-6"/>
    </svg>
  ),
  Gear: () => (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#7C3AED" strokeWidth="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  Laptop: () => (
    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="#7C3AED" strokeWidth="2">
      <rect x="2" y="4" width="20" height="13" rx="2"/><line x1="0" y1="21" x2="24" y2="21"/>
    </svg>
  ),
  Chat: () => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#06B6D4" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="#F59E0B">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
};

/* ─── HELPERS ─── */
function FloatIcon({ style, delay = 0, children, size = 52 }) {
  return (
    <div className="float-icon" style={{ width:size, height:size, animationDelay:`${delay}s`, ...style }}>
      {children}
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); io.unobserve(el); }
    }, { threshold: 0.09 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function SocialBar() {
  return (
    <div className="social-bar">
      <a href="#" className="social-btn"><Icons.GitHub /></a>
      <a href="#" className="social-btn"><Icons.LinkedIn /></a>
      <a href="#" className="social-btn"><Icons.Twitter /></a>
      <a href={`mailto:${EMAIL}`} className="social-btn" title="Email me"><Icons.Mail /></a>
    </div>
  );
}

/* ══════════════════ HERO ══════════════════ */
function HeroSection({ scrollTo }) {
  const textRef = useReveal(); const visRef = useReveal();
  return (
    <section id="home" className="pf-hero">
      <div className="blob" style={{width:700,height:700,background:'radial-gradient(circle,#C4B5FD 0%,#DDD6FE 40%,transparent 70%)',right:-180,top:-100}}/>
      <div className="blob" style={{width:400,height:400,background:'radial-gradient(circle,#FDE68A 0%,#FEF3C7 50%,transparent 70%)',right:120,bottom:0,filter:'blur(50px)'}}/>
      <div className="blob" style={{width:300,height:300,background:'radial-gradient(circle,#FBCFE8 0%,transparent 70%)',left:-80,bottom:100,filter:'blur(60px)'}}/>
      <div className="pf-container" style={{position:'relative',zIndex:2,width:'100%'}}>
        <div className="pf-hero-grid">
          <div className="pf-hero-text reveal" ref={textRef}>
            <div className="pf-tag">Available for work</div>
            <h1>Hi, I'm<span>Alex Morgan.</span></h1>
            <div className="pf-subtitle">Software Developer &amp; Architect</div>
            <p>I design and build scalable, resilient software systems — from microservice architectures to seamless user-facing applications that solve real problems.</p>
            <div className="pf-btns">
              <a href={`mailto:${EMAIL}?subject=Hire%20Me%20–%20Project%20Inquiry`} className="btn-primary">Hire Me</a>
              <button className="btn-outline" onClick={() => scrollTo('portfolio')}>View Portfolio</button>
            </div>
            <SocialBar />
          </div>
          <div className="pf-hero-visual reveal d2" ref={visRef}>
            <div className="hero-blob-bg"/>
            <div className="avatar-placeholder"><div className="avatar-silhouette"/></div>
            <FloatIcon size={56} style={{top:60,right:120}} delay={0}>
              <svg width="34" height="34" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#470137"/><text x="5" y="22" fontSize="13" fontWeight="800" fill="white" fontFamily="sans-serif">XD</text></svg>
            </FloatIcon>
            <FloatIcon size={52} style={{top:30,right:220}} delay={0.8}>
              <svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill="white"/><circle cx="15" cy="15" r="7" fill="#4285F4"/><path d="M15 8h13.5A15 15 0 0128 15z" fill="#EA4335"/><path d="M15 8H1.5A15 15 0 002 15z" fill="#FBBC04"/><path d="M28 15A15 15 0 0115 30l-6.5-11.25z" fill="#34A853"/><circle cx="15" cy="15" r="4" fill="#4285F4"/></svg>
            </FloatIcon>
            <FloatIcon size={52} style={{top:40,right:30}} delay={1.4}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="11" r="6" fill="#F59E0B"/><rect x="11" y="17" width="6" height="2" rx="1" fill="#D97706"/><rect x="12" y="19" width="4" height="2" rx="1" fill="#D97706"/></svg>
            </FloatIcon>
            <FloatIcon size={44} style={{bottom:200,right:-10}} delay={2.0}><Icons.Gear/></FloatIcon>
            <FloatIcon size={60} style={{bottom:120,left:40}} delay={0.4}><Icons.Code/></FloatIcon>
            <FloatIcon size={48} style={{top:150,left:20}} delay={1.2}><Icons.Database/></FloatIcon>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ ABOUT ══════════════════ */
const SKILLS = ['Node.js','React','TypeScript','Go','AWS','Docker','Kubernetes','PostgreSQL','Redis','GraphQL','Microservices','CI/CD'];

function AboutSection({ scrollTo }) {
  const visRef = useReveal(); const textRef = useReveal();
  return (
    <section id="about" className="pf-about">
      <div className="blob" style={{width:600,height:600,background:'radial-gradient(circle,#DDD6FE 0%,transparent 65%)',left:-200,top:-100}}/>
      <div className="blob" style={{width:350,height:350,background:'radial-gradient(circle,#FBCFE8 0%,transparent 70%)',right:50,bottom:0,filter:'blur(60px)'}}/>
      <div className="pf-container" style={{position:'relative',zIndex:2}}>
        <div className="pf-about-grid">
          <div className="about-visual reveal" ref={visRef}>
            <div className="about-blob-bg"/>
            <div className="about-avatar"><div className="about-silhouette"/></div>
            <FloatIcon size={60} style={{top:10,right:-10}} delay={1.0}><Icons.Laptop/></FloatIcon>
            <FloatIcon size={52} style={{bottom:60,right:10}} delay={2.0}><Icons.Chat/></FloatIcon>
            <FloatIcon size={44} style={{bottom:100,left:-10}} delay={1.6}><Icons.Star/></FloatIcon>
          </div>
          <div className="about-text reveal d2" ref={textRef}>
            <h2>About Me<br/><span>I'm Alex Morgan,</span></h2>
            <div className="role-label">a Software Developer &amp; Architect</div>
            <p>I have a passion for building robust, scalable software systems. With over 7 years of experience, I specialize in system design, cloud architecture, and high-performance applications.</p>
            <p>I bridge the gap between business needs and technical implementation — designing systems that are flexible for tomorrow, not just functional today.</p>
            <div className="skills-grid">{SKILLS.map(s=><span key={s} className="skill-chip">{s}</span>)}</div>
            <div className="stat-cards-row">
              {[['7+','Years of Experience'],['80+','Projects Delivered'],['40+','Happy Clients']].map(([n,l])=>(
                <div key={l} className="stat-card"><div className="num">{n}</div><div className="label">{l}</div></div>
              ))}
            </div>
            <div style={{marginTop:28}}>
              <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="btn-primary">Contact Me</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ PORTFOLIO ══════════════════ */
const PROJECTS = [
  {emoji:'🏗️',title:'Cloud Infra Platform',desc:'Multi-tenant infrastructure management with real-time resource monitoring and automated scaling across AWS and GCP.',grad:'linear-gradient(135deg,#7C3AED,#5B21B6)',tags:[{l:'Go'},{l:'Kubernetes',c:'teal'},{l:'AWS',c:'green'}]},
  {emoji:'📊',title:'Analytics Dashboard',desc:'Real-time BI dashboard processing 50M+ events/day with sub-second query performance via stream processing.',grad:'linear-gradient(135deg,#0E7490,#0284C7)',tags:[{l:'React'},{l:'Kafka',c:'teal'},{l:'ClickHouse',c:'green'}]},
  {emoji:'🛒',title:'E-Commerce Platform',desc:'High-throughput backend with event-driven microservices, CQRS pattern, and distributed transaction management.',grad:'linear-gradient(135deg,#065F46,#059669)',tags:[{l:'Node.js'},{l:'RabbitMQ',c:'amber'},{l:'PostgreSQL'}]},
  {emoji:'🔐',title:'Auth & IAM Service',desc:'Zero-trust identity & access management with OAuth 2.0/OIDC, fine-grained RBAC, and audit logging at scale.',grad:'linear-gradient(135deg,#B45309,#D97706)',tags:[{l:'Go'},{l:'OAuth 2.0',c:'pink'},{l:'Redis',c:'teal'}]},
  {emoji:'🤖',title:'AI Pipeline Orchestrator',desc:'ML model training and inference pipeline platform with auto-scaling GPU workloads and experiment tracking.',grad:'linear-gradient(135deg,#BE185D,#9D174D)',tags:[{l:'Python'},{l:'PyTorch',c:'pink'},{l:'Airflow',c:'teal'}]},
  {emoji:'🌐',title:'API Gateway & Mesh',desc:'Custom API gateway with service mesh, rate limiting, circuit breaking, and distributed tracing across 30+ services.',grad:'linear-gradient(135deg,#1E40AF,#3B82F6)',tags:[{l:'Go'},{l:'Envoy',c:'teal'},{l:'Istio',c:'green'}]},
];

function PortfolioSection() {
  const hdrRef = useReveal(); const footRef = useReveal();
  const refs = PROJECTS.map(()=>useReveal());
  return (
    <section id="portfolio" className="pf-portfolio">
      <div className="blob" style={{width:500,height:500,background:'radial-gradient(circle,#C4B5FD 0%,transparent 65%)',right:-150,top:-80}}/>
      <div className="pf-container" style={{position:'relative',zIndex:2}}>
        <div className="section-header reveal" ref={hdrRef}>
          <div className="section-tag">RECENT WORK</div>
          <h2>My Portfolio</h2>
          <p>Some of my recent projects and case studies</p>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p,i)=>(
            <div key={p.title} className={`project-card reveal d${(i%4)+1}`} ref={refs[i]}>
              <div className="project-thumb">
                <div className="thumb-bg" style={{background:p.grad}}/>
                <div className="browser-bar">
                  {['#FF5F57','#FFBD2E','#28C840'].map(c=>(
                    <span key={c} style={{width:8,height:8,borderRadius:'50%',background:c,display:'block'}}/>
                  ))}
                </div>
                <div className="thumb-icon">{p.emoji}</div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3><p>{p.desc}</p>
                <div className="tag-row">
                  {p.tags.map(t=><span key={t.l} className={`tag-chip${t.c?' '+t.c:''}`}>{t.l}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="portfolio-footer reveal" ref={footRef}>
          <button className="btn-outline">View All Projects</button>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ PRICING ══════════════════ */
const PRICING_CATS = [
  {
    emoji:'🌐', label:'Website Development', bg:'#EDE9FE', col:'#7C3AED',
    desc:'Modern, scalable websites and web apps built for performance and growth',
    cols:3, accent:'linear-gradient(90deg,#7C3AED,#A78BFA)',
    items:[
      {name:'Starter Website',   desc:'Simple landing pages or static sites',                         price:'$200 – $500'},
      {name:'Business Website',  desc:'Dynamic sites with APIs, authentication & dashboards',         price:'$500 – $1,600', featured:true},
      {name:'Advanced Web App',  desc:'SaaS platforms, payment systems, multi-user systems',          price:'$1,600 – $5,000+'},
    ],
  },
  {
    emoji:'🧠', label:'Software Application Development', bg:'#ECFDF5', col:'#059669',
    desc:'Full-scale applications built for startups and enterprises',
    cols:2, accent:'linear-gradient(90deg,#059669,#34D399)',
    items:[
      {name:'MVP Development',          desc:'Fast, lean product to validate your idea',                      price:'$1,250 – $3,750'},
      {name:'Production-Ready Systems', desc:'Scalable, secure, and fully optimized platforms',               price:'$3,750 – $12,500+', featured:true},
    ],
  },
  {
    emoji:'🏗️', label:'Software Architecture & System Design', bg:'#FFF7ED', col:'#D97706',
    desc:'Designing systems that scale, perform, and last',
    cols:3, accent:'linear-gradient(90deg,#D97706,#FBBF24)',
    items:[
      {name:'Architecture Planning',    desc:'High-level system design and technical direction',             price:'$200 – $650'},
      {name:'Full System Architecture', desc:'Detailed documentation, diagrams & scalability strategy',      price:'$650 – $3,200+', featured:true},
      {name:'Enterprise Architecture',  desc:'Large-scale, high-performance distributed system design',      price:'$3,200 – $10,000+'},
    ],
  },
  {
    emoji:'🧑‍💼', label:'Technical Consultation', bg:'#EFF6FF', col:'#1D4ED8',
    desc:'Expert guidance to solve complex technical and product challenges',
    cols:3, accent:'linear-gradient(90deg,#1D4ED8,#60A5FA)',
    items:[
      {name:'Hourly Consultation', desc:'Focused session on your specific technical challenge', price:'$20 – $65',    unit:'/hr'},
      {name:'Weekly Retainer',     desc:'Dedicated weekly advisory and implementation support', price:'$130 – $650',  featured:true},
      {name:'Monthly Advisory',    desc:'Ongoing strategic technical guidance each month',      price:'$320 – $2,000+', unit:'/mo'},
    ],
  },
  {
    emoji:'🤖', label:'AI Integration', bg:'#FDF2F8', col:'#BE185D',
    desc:'Add intelligent features to your existing applications',
    cols:2, accent:'linear-gradient(90deg,#BE185D,#F472B6)',
    items:[
      {name:'Basic AI Integration',  desc:'Chatbots, automation, API integrations',              price:'$320 – $1,250'},
      {name:'Advanced AI Systems',   desc:'Smart search, recommendations, AI workflows',         price:'$1,250 – $5,000+', featured:true},
    ],
  },
  {
    emoji:'🧬', label:'AI Customization', bg:'#F5F3FF', col:'#6D28D9',
    desc:'Tailored AI solutions built specifically for your business',
    cols:2, accent:'linear-gradient(90deg,#6D28D9,#A78BFA)',
    items:[
      {name:'Custom AI Workflows',    desc:'Business-specific automation and intelligence pipelines', price:'$2,000 – $6,500'},
      {name:'End-to-End AI Products', desc:'Full AI-powered platforms and tools',                   price:'$6,500 – $20,000+', featured:true},
    ],
  },
];

function PricingSection({ scrollTo }) {
  const hdrRef   = useReveal();
  const maintRef = useReveal();
  const ctaRef   = useReveal();
  const catRefs  = PRICING_CATS.map(()=>useReveal());

  const hireSubject  = encodeURIComponent("Hire Me – Project Inquiry");
  const hireBody     = encodeURIComponent("Hi Alex,\n\nI'd like to discuss a project with you.\n\nProject details:\n");
  const contactSubject = encodeURIComponent("General Inquiry");
  const contactBody  = encodeURIComponent("Hi Alex,\n\n");

  return (
    <section id="pricing" className="pf-pricing">
      <div className="blob" style={{width:700,height:700,background:'radial-gradient(circle,#DDD6FE 0%,transparent 65%)',left:-220,top:-100}}/>
      <div className="blob" style={{width:450,height:450,background:'radial-gradient(circle,#FDE68A 0%,transparent 70%)',right:-120,bottom:0,filter:'blur(60px)'}}/>
      <div className="blob" style={{width:300,height:300,background:'radial-gradient(circle,#FBCFE8 0%,transparent 70%)',right:200,top:100,filter:'blur(80px)'}}/>

      <div className="pf-container" style={{position:'relative',zIndex:2}}>

        {/* Header */}
        <div className="section-header reveal" ref={hdrRef}>
          <div className="section-tag">TRANSPARENT PRICING</div>
          <h2>💼 Pricing</h2>
          <p style={{maxWidth:580,margin:'0 auto'}}>
            Transparent pricing for high-impact digital solutions. Every project is unique —
            here's a clear breakdown based on scope and complexity.
          </p>
        </div>

        <div className="pricing-categories">

          {/* Category blocks */}
          {PRICING_CATS.map((cat, ci) => (
            <div key={cat.label} className="reveal d1" ref={catRefs[ci]}>
              <div className="pricing-category-header">
                <div className="pricing-cat-emoji" style={{background:cat.bg}}>{cat.emoji}</div>
                <div>
                  <h3>{cat.label}</h3>
                  <p>{cat.desc}</p>
                </div>
              </div>
              <div className={`pricing-row cols-${cat.cols}`}>
                {cat.items.map(item => (
                  <div key={item.name} className={`pricing-card${item.featured?' featured':''}`}>
                    <div className="pricing-card-accent" style={{background:cat.accent}}/>
                    <div className="pricing-card-name">{item.name}</div>
                    <div className="pricing-card-desc">{item.desc}</div>
                    <div className="pricing-card-price">
                      {item.price}
                      {item.unit && <span className="unit"> {item.unit}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Maintenance banner */}
          <div className="reveal d1" ref={maintRef}>
            <div className="pricing-maintenance">
              <div className="m-left">
                <h4>⚙️ Ongoing Support &amp; Maintenance</h4>
                <p>Keep your systems running at peak performance with proactive support and monitoring.</p>
                <div className="m-dots">
                  {['System maintenance & updates','Performance optimization','Hosting & monitoring'].map(d=>(
                    <span key={d} className="m-dot">{d}</span>
                  ))}
                </div>
              </div>
              <div className="m-right">
                <div className="m-price">$35 – $200</div>
                <div className="m-unit">per month</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA box */}
        <div className="pricing-cta-box reveal" ref={ctaRef}>
          <div className="cta-glow"/>
          <div className="cta-dots"/>
          <h3>🚀 Let's Build Something Valuable</h3>
          <p>
            Every project is different. Final pricing depends on your goals, timeline, and complexity.
            Ready to start? Let's talk.
          </p>
          <div className="pricing-cta-btns">
            <a
              href={`mailto:${EMAIL}?subject=${hireSubject}&body=${hireBody}`}
              className="btn-white"
            >
              ✉️ Hire Me
            </a>
            <a
              href={`mailto:${EMAIL}?subject=${contactSubject}&body=${contactBody}`}
              className="btn-ghost"
            >
              Contact Me
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ══════════════════ CONTACT ══════════════════ */
function ContactSection() {
  const leftRef  = useReveal();
  const rightRef = useReveal();
  const [form, setForm]       = useState({name:'',email:'',subject:'',message:''});
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f=>({...f,[e.target.name]:e.target.value}));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) { alert('Please fill in all required fields.'); return; }
    setLoading(true);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    const sub  = encodeURIComponent(form.subject || 'Portfolio Contact');
    window.location.href = `mailto:${EMAIL}?subject=${sub}&body=${body}`;
    setTimeout(()=>{ setLoading(false); setSent(true); setForm({name:'',email:'',subject:'',message:''}); }, 800);
  };

  return (
    <section id="contact" className="pf-contact">
      <div className="blob" style={{width:600,height:600,background:'radial-gradient(circle,#DDD6FE 0%,transparent 65%)',right:-150,bottom:-100}}/>
      <div className="blob" style={{width:400,height:400,background:'radial-gradient(circle,#FBCFE8 0%,transparent 70%)',left:-100,top:0,filter:'blur(60px)'}}/>
      <div className="pf-container" style={{position:'relative',zIndex:2}}>
        <div className="section-header reveal">
          <div className="section-tag">GET IN TOUCH</div>
          <h2>Let's Work Together!</h2>
          <p>I'm excited to hear about your project. Reach out and let's create something amazing.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-text reveal" ref={leftRef}>
            <p>Fill out the form or reach me directly — I typically respond within 24 hours on business days.</p>
            <div className="contact-items">
              {[
                {icon:<Icons.Mail size={20}/>,  label:'Email',    value:EMAIL,                        href:`mailto:${EMAIL}`},
                {icon:<Icons.Phone/>,            label:'Phone',    value:'+1 (555) 234-5678',          href:'tel:+15552345678'},
                {icon:<Icons.MapPin/>,            label:'Location', value:'San Francisco — Remote',    href:null},
              ].map(c=>(
                <div key={c.label} className="contact-item">
                  <div className="ci-icon">{c.icon}</div>
                  <div>
                    <div className="ci-label">{c.label}</div>
                    {c.href
                      ? <a href={c.href} className="ci-value" style={{textDecoration:'none',color:'var(--dark)'}}>{c.value}</a>
                      : <div className="ci-value">{c.value}</div>
                    }
                  </div>
                </div>
              ))}
            </div>
            <SocialBar/>
          </div>

          <div className="reveal d2" ref={rightRef}>
            <div className="contact-form-card">
              <h3>Send a Message ✉️</h3>
              {[
                {label:'Your Name',  name:'name',    placeholder:'John Doe',         type:'text'},
                {label:'Your Email', name:'email',   placeholder:'john@example.com', type:'email'},
                {label:'Subject',    name:'subject', placeholder:'Project inquiry',   type:'text'},
              ].map(f=>(
                <div key={f.name} className="form-group">
                  <label>{f.label}</label>
                  <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder}/>
                </div>
              ))}
              <div className="form-group">
                <label>Your Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." style={{height:110}}/>
              </div>
              {sent && <div className="success-msg">✅ Your email client opened! Looking forward to connecting.</div>}
              <button className="btn-primary" onClick={handleSubmit} style={{opacity:loading?.7:1}}>
                {loading ? 'Opening email…' : 'Send Message'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════ RESOURCES ══════════════════ */

/* ── Architecture document content generators ── */
const WEBSITE_DOC = `# Simple Website Architecture Blueprint
## By Alex Morgan — Software Developer & Architect
## Free Resource | alex.morgan@example.com
${'='.repeat(60)}

## OVERVIEW
A production-ready architecture for modern static/dynamic
websites. Suitable for portfolios, landing pages, blogs,
and small business sites.

${'─'.repeat(60)}
## 1. SYSTEM LAYERS

  [User / Browser]
       │
       ▼
  [CDN / Edge Cache]          ← Cloudflare / Vercel Edge
       │
       ▼
  [Web Server / SSR]          ← Next.js / Nuxt / Astro
       │
       ▼
  [API Layer (optional)]      ← REST or serverless functions
       │
       ▼
  [Database / CMS]            ← PostgreSQL / Headless CMS
       │
       ▼
  [Object Storage]            ← S3 / Cloudflare R2 (media)

${'─'.repeat(60)}
## 2. RECOMMENDED TECH STACK

  Frontend:   Next.js 14 (App Router) or Astro 4
  Styling:    Tailwind CSS + shadcn/ui
  Hosting:    Vercel / Netlify (auto-deploy on git push)
  CDN:        Cloudflare (free tier covers most sites)
  CMS:        Sanity.io or Contentlayer (markdown)
  Database:   PlanetScale (MySQL) or Supabase (Postgres)
  Auth:       NextAuth.js / Clerk
  Analytics:  Plausible (privacy-first) or Vercel Analytics
  Forms:      React Hook Form + Zod validation
  Email:      Resend + React Email

${'─'.repeat(60)}
## 3. FOLDER STRUCTURE

  /
  ├── app/                  Next.js App Router
  │   ├── (marketing)/      Public pages
  │   ├── (dashboard)/      Authenticated area
  │   └── api/              Route handlers
  ├── components/
  │   ├── ui/               Reusable primitives
  │   └── sections/         Page sections
  ├── lib/                  Utilities & helpers
  ├── hooks/                Custom React hooks
  ├── public/               Static assets
  └── content/              MDX / markdown files

${'─'.repeat(60)}
## 4. PERFORMANCE CHECKLIST

  ✓ Static generation (SSG) for all public pages
  ✓ Image optimisation via next/image or Astro assets
  ✓ Critical CSS inlined, rest deferred
  ✓ Font subsetting + display:swap
  ✓ Edge middleware for geo/AB routing
  ✓ HTTP/2 + Brotli compression at CDN
  ✓ Service Worker for offline support (optional)
  ✓ Core Web Vitals: LCP < 2.5s, CLS < 0.1, FID < 100ms

${'─'.repeat(60)}
## 5. SECURITY ESSENTIALS

  ✓ HTTPS everywhere (auto via Vercel/Netlify)
  ✓ Content Security Policy (CSP) headers
  ✓ Rate limiting on API routes (Upstash Redis)
  ✓ Input validation with Zod on all forms
  ✓ Environment variables — never committed to git
  ✓ Dependabot for dependency updates
  ✓ OWASP Top 10 awareness

${'─'.repeat(60)}
## 6. DEPLOYMENT PIPELINE

  git push → GitHub Actions CI
       │
       ├─ Lint + Type-check
       ├─ Unit tests (Vitest)
       ├─ E2E tests (Playwright)
       └─ Deploy to Vercel (preview → production)

${'─'.repeat(60)}
## 7. COST ESTIMATE (monthly)

  Vercel Pro:       $20
  Cloudflare:       Free
  Supabase:         Free – $25
  Sanity CMS:       Free – $15
  Domain:           ~$12/yr
  ─────────────────────────
  Total:            ~$20–60/month

${'─'.repeat(60)}
## CONTACT

Need help implementing this architecture?
📧 alex.morgan@example.com
🌐 alexmorgan.dev
💼 Available for hire — see Pricing section

© 2026 Alex Morgan. Free to use with attribution.
`;

const SAAS_DOC = `# SaaS Application Architecture Blueprint
## By Alex Morgan — Software Developer & Architect
## Free Resource | alex.morgan@example.com
${'='.repeat(60)}

## OVERVIEW
A battle-tested, scalable architecture for multi-tenant
SaaS products. Designed for 0 → 100k users without
major rewrites.

${'─'.repeat(60)}
## 1. HIGH-LEVEL SYSTEM DIAGRAM

  [Clients]  Web  |  Mobile  |  3rd-party (API)
       │
       ▼
  ┌─────────────────────────────────────┐
  │           API GATEWAY               │  ← Kong / AWS API GW
  │  Auth · Rate Limit · Routing        │
  └──────────────┬──────────────────────┘
                 │
       ┌─────────┼─────────┐
       ▼         ▼         ▼
  [Auth Svc] [Core API] [Worker Svc]
  (Clerk/    (Node.js   (BullMQ /
  Auth0)     + Prisma)   Temporal)
       │         │         │
       └────┬────┘         │
            ▼              ▼
       [PostgreSQL]   [Message Queue]
       (multi-tenant)  (Redis / SQS)
            │
            ▼
       [Object Store]     [Search]
       (S3 / R2)          (Meilisearch)

${'─'.repeat(60)}
## 2. MULTI-TENANCY STRATEGY

  OPTION A — Schema-per-tenant (recommended for <500 tenants)
    └─ Each tenant gets isolated Postgres schema
    └─ Row-level security (RLS) for shared tables

  OPTION B — Row-level isolation (best for 500+ tenants)
    └─ tenant_id foreign key on every table
    └─ Supabase RLS policies or Prisma middleware

  OPTION C — Database-per-tenant (enterprise / compliance)
    └─ Separate database instances per customer
    └─ Higher cost, max isolation

${'─'.repeat(60)}
## 3. RECOMMENDED TECH STACK

  API:          Node.js + Fastify or tRPC
  ORM:          Prisma + PlanetScale or Neon
  Auth:         Clerk (with org support) or Auth0
  Queue:        BullMQ on Upstash Redis
  Cache:        Redis (session + hot data)
  Search:       Meilisearch or Typesense
  Storage:      AWS S3 or Cloudflare R2
  Email:        Resend + React Email templates
  Payments:     Stripe (subscriptions + metered)
  Analytics:    PostHog (product analytics)
  Monitoring:   Sentry + Datadog / Grafana
  Infra:        AWS ECS + RDS or Railway + Neon

${'─'.repeat(60)}
## 4. FOLDER STRUCTURE (monorepo)

  /
  ├── apps/
  │   ├── web/              Next.js frontend
  │   ├── api/              Fastify REST / tRPC
  │   └── workers/          Background jobs
  ├── packages/
  │   ├── db/               Prisma schema + client
  │   ├── auth/             Auth utilities
  │   ├── ui/               Shared component library
  │   └── emails/           React Email templates
  ├── infra/                Terraform / Pulumi IaC
  └── .github/              CI/CD workflows

${'─'.repeat(60)}
## 5. SUBSCRIPTION & BILLING

  Stripe Products → Plans → Subscriptions
       │
       ▼
  Webhook → /api/webhooks/stripe
       │
       ├─ checkout.session.completed  → activate plan
       ├─ invoice.paid                → extend period
       ├─ customer.subscription.deleted → downgrade
       └─ payment_intent.failed        → notify user

  Feature gates via plan metadata:
    { seats: 5, storage_gb: 10, api_calls: 50000 }

${'─'.repeat(60)}
## 6. SCALABILITY CHECKPOINTS

  0 → 1k users:    Single server, managed DB, Vercel
  1k → 10k:        Add Redis cache, CDN, background jobs
  10k → 50k:       Horizontal scaling, read replicas, queues
  50k → 100k:      Microservice extraction, global CDN
  100k+:           Dedicated infra team, SRE practices

${'─'.repeat(60)}
## 7. OBSERVABILITY STACK

  Logs:     Axiom / Logtail (structured JSON)
  Metrics:  Prometheus + Grafana
  Traces:   OpenTelemetry → Jaeger / Datadog APM
  Errors:   Sentry (with source maps)
  Uptime:   Checkly + PagerDuty
  Alerts:   Slack webhooks for P1 incidents

${'─'.repeat(60)}
## 8. SECURITY ARCHITECTURE

  ✓ Zero-trust network (VPC + private subnets)
  ✓ mTLS between internal services
  ✓ Secrets management: AWS Secrets Manager / Doppler
  ✓ SOC 2 / GDPR data residency controls
  ✓ Penetration testing before launch
  ✓ DDoS protection: Cloudflare Pro
  ✓ WAF rules for OWASP Top 10
  ✓ Automated SAST in CI (CodeQL / Snyk)

${'─'.repeat(60)}
## 9. COST ESTIMATE (monthly at 10k users)

  AWS ECS (2x t3.medium):   $60
  RDS Postgres (db.t4g.medium): $80
  Upstash Redis:            $20
  Cloudflare Pro:           $20
  Clerk (up to 10k):        $25
  Stripe:                   2.9% + $0.30 per txn
  Resend (50k emails):      $20
  Sentry:                   $26
  Monitoring:               $40
  ─────────────────────────────
  Total infra:              ~$300–500/month
  (scales to $1k+ at 50k users)

${'─'.repeat(60)}
## CONTACT

Need help building or architecting your SaaS?
📧 alex.morgan@example.com
🌐 alexmorgan.dev
💼 See Pricing — Architecture services from $650

© 2026 Alex Morgan. Free to use with attribution.
`;

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

/* ── mini SVG architecture diagrams ── */
function WebsiteDiagram() {
  const nodes = [
    { x:110, y:8,  w:80, h:26, label:'Browser / User', fill:'#7C3AED', rx:8 },
    { x:110, y:58, w:80, h:26, label:'CDN / Edge',      fill:'#0E7490', rx:8 },
    { x:14,  y:110,w:76, h:26, label:'Next.js SSR',     fill:'#059669', rx:7 },
    { x:110, y:110,w:76, h:26, label:'REST / GraphQL',  fill:'#BE185D', rx:7 },
    { x:206, y:110,w:76, h:26, label:'Supabase DB',     fill:'#D97706', rx:7 },
  ];
  const lines = [
    [150,34,150,58],[150,84,52,110],[150,84,148,110],[150,84,244,110],
  ];
  return (
    <svg viewBox="0 0 296 148" style={{position:'relative',zIndex:1,width:'100%',height:'auto',maxWidth:296}}>
      <defs>
        <marker id="wArrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(196,181,253,0.55)"/>
        </marker>
        <filter id="wGlow">
          <feGaussianBlur stdDeviation="2" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* connection lines */}
      {lines.map(([x1,y1,x2,y2],i)=>(
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(196,181,253,0.3)" strokeWidth="1.5"
          strokeDasharray="4 3" markerEnd="url(#wArrow)"/>
      ))}
      {/* node cards */}
      {nodes.map(n=>(
        <g key={n.label} filter="url(#wGlow)">
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.rx}
            fill={n.fill} fillOpacity=".82"
            stroke="rgba(255,255,255,0.15)" strokeWidth=".8"/>
          <text x={n.x+n.w/2} y={n.y+16.5} textAnchor="middle"
            fontSize="8.8" fill="white" fontFamily="'Sora',sans-serif" fontWeight="700"
            letterSpacing=".2">{n.label}</text>
        </g>
      ))}
      {/* footer label */}
      <text x="148" y="143" textAnchor="middle" fontSize="7.5"
        fill="rgba(255,255,255,0.25)" fontFamily="sans-serif" letterSpacing=".5">
        Vercel · Cloudflare · PostgreSQL · CI/CD
      </text>
    </svg>
  );
}

function SaasDiagram() {
  const top    = { x:108, y:6,  w:80, h:24, label:'API Gateway',  fill:'#7C3AED' };
  const mid    = [
    { x:14,  y:52, w:72, h:24, label:'Auth Svc',   fill:'#BE185D' },
    { x:112, y:52, w:72, h:24, label:'Core API',   fill:'#0E7490' },
    { x:210, y:52, w:72, h:24, label:'Workers',    fill:'#D97706' },
  ];
  const bottom = [
    { x:14,  y:100, w:72, h:24, label:'Postgres',  fill:'#059669' },
    { x:112, y:100, w:72, h:24, label:'Redis',     fill:'#DC2626' },
    { x:210, y:100, w:72, h:24, label:'S3 / R2',   fill:'#1D4ED8' },
  ];
  const topLines  = [[148,30,50,52],[148,30,148,52],[148,30,246,52]];
  const midLines  = [[50,76,50,100],[148,76,148,100],[246,76,246,100]];
  return (
    <svg viewBox="0 0 296 140" style={{position:'relative',zIndex:1,width:'100%',height:'auto',maxWidth:296}}>
      <defs>
        <marker id="sArrow" markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 Z" fill="rgba(196,181,253,0.5)"/>
        </marker>
        <filter id="sGlow">
          <feGaussianBlur stdDeviation="1.8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* lines top→mid */}
      {topLines.map(([x1,y1,x2,y2],i)=>(
        <line key={'t'+i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(196,181,253,0.28)" strokeWidth="1.4"
          strokeDasharray="4 3" markerEnd="url(#sArrow)"/>
      ))}
      {/* lines mid→bottom */}
      {midLines.map(([x1,y1,x2,y2],i)=>(
        <line key={'m'+i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(196,181,253,0.22)" strokeWidth="1.4"
          strokeDasharray="4 3" markerEnd="url(#sArrow)"/>
      ))}
      {/* top node */}
      <g filter="url(#sGlow)">
        <rect x={top.x} y={top.y} width={top.w} height={top.h} rx="7"
          fill={top.fill} fillOpacity=".85"
          stroke="rgba(255,255,255,0.15)" strokeWidth=".8"/>
        <text x={top.x+top.w/2} y={top.y+15.5} textAnchor="middle"
          fontSize="8.5" fill="white" fontFamily="'Sora',sans-serif" fontWeight="700">{top.label}</text>
      </g>
      {/* mid + bottom nodes */}
      {[...mid,...bottom].map(n=>(
        <g key={n.label} filter="url(#sGlow)">
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="6"
            fill={n.fill} fillOpacity=".82"
            stroke="rgba(255,255,255,0.12)" strokeWidth=".8"/>
          <text x={n.x+n.w/2} y={n.y+15.5} textAnchor="middle"
            fontSize="8.5" fill="white" fontFamily="'Sora',sans-serif" fontWeight="700">{n.label}</text>
        </g>
      ))}
      {/* footer */}
      <text x="148" y="135" textAnchor="middle" fontSize="7.5"
        fill="rgba(255,255,255,0.22)" fontFamily="sans-serif" letterSpacing=".5">
        Multi-tenant · Event-driven · Auto-scaling
      </text>
    </svg>
  );
}

function ResourcesSection() {
  const hdrRef  = useReveal();
  const statRef = useReveal();
  const [dlState, setDlState] = useState({website:'idle', saas:'idle'});

  const handleDownload = (key, filename, content) => {
    setDlState(s=>({...s,[key]:'downloading'}));
    setTimeout(()=>{
      downloadTextFile(filename, content);
      setDlState(s=>({...s,[key]:'done'}));
      setTimeout(()=>setDlState(s=>({...s,[key]:'idle'})), 3500);
    }, 700);
  };

  const cards = [
    {
      key:      'website',
      type:     'Website Architecture',
      title:    'Simple Website Architecture Blueprint',
      desc:     'Everything you need to design, build, and deploy a fast, modern website — from tech stack decisions to deployment pipelines.',
      Diagram:  WebsiteDiagram,
      glowColor:'#7C3AED',
      stripe:   'linear-gradient(180deg,#7C3AED,#9D6EF5)',
      btnClass: 'primary',
      filename: 'website-architecture-blueprint.txt',
      content:  WEBSITE_DOC,
      downloads:'2,140',
      badge:    null,
      includes: [
        '7-layer system architecture',
        'Full recommended tech stack',
        'Project folder structure',
        'Core Web Vitals checklist',
        'Security essentials guide',
        'CI/CD pipeline diagram',
        'Monthly cost breakdown',
      ],
      meta: [
        {icon:'📄', label:'TXT + Markdown'},
        {icon:'⚡', label:'Free forever'},
        {icon:'🔄', label:'Updated 2026'},
      ],
    },
    {
      key:      'saas',
      type:     'SaaS Architecture',
      title:    'SaaS Application Architecture Blueprint',
      desc:     'A battle-tested guide for building scalable multi-tenant SaaS products — covering auth, billing, queues, observability, and more.',
      Diagram:  SaasDiagram,
      glowColor:'#0E7490',
      stripe:   'linear-gradient(180deg,#0E7490,#0284C7)',
      btnClass: 'secondary',
      filename: 'saas-architecture-blueprint.txt',
      content:  SAAS_DOC,
      downloads:'3,872',
      badge:    'POPULAR',
      includes: [
        'High-level system diagram',
        '3 multi-tenancy strategies',
        'Full SaaS tech stack',
        'Monorepo folder structure',
        'Stripe billing integration',
        'Scalability checkpoints',
        'Observability & security',
        'Cost estimate at 10k users',
      ],
      meta: [
        {icon:'📄', label:'TXT + Markdown'},
        {icon:'⚡', label:'Free forever'},
        {icon:'🔄', label:'Updated 2026'},
      ],
    },
  ];

  const cardRefs = cards.map(()=>useReveal());

  /* checkmark icon inline */
  const CheckIcon = () => (
    <svg viewBox="0 0 10 10" fill="none" stroke="#C4B5FD" strokeWidth="1.8" strokeLinecap="round">
      <polyline points="1.5,5 4,7.5 8.5,2.5"/>
    </svg>
  );

  return (
    <section id="resources" className="pf-resources">
      {/* ambient blobs */}
      <div className="blob" style={{width:500,height:500,background:'radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 65%)',left:-180,top:100,filter:'blur(50px)'}}/>
      <div className="blob" style={{width:400,height:400,background:'radial-gradient(circle,rgba(6,182,212,0.12) 0%,transparent 65%)',right:-120,bottom:80,filter:'blur(50px)'}}/>

      <div className="pf-container" style={{position:'relative',zIndex:2}}>

        {/* Header */}
        <div className="section-header reveal" ref={hdrRef}>
          <div className="section-tag">FREE DOWNLOADS</div>
          <h2>📐 Architecture Resources</h2>
          <p style={{maxWidth:560,margin:'0 auto'}}>
            Practical, production-tested architecture blueprints — completely free.
            No email required. Just download and start building.
          </p>
        </div>

        {/* Stat bar */}
        <div className="res-stat-bar reveal" ref={statRef}>
          {[
            {num:'6,000+', lbl:'Total Downloads'},
            {num:'2',      lbl:'Free Blueprints'},
            {num:'100%',   lbl:'No Signup Needed'},
          ].map(s=>(
            <div key={s.lbl} className="res-stat-item">
              <div className="res-stat-num">{s.num}</div>
              <div className="res-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="res-grid">
          {cards.map((c, i) => {
            const state = dlState[c.key];
            return (
              <div key={c.key} className="res-card reveal" ref={cardRefs[i]}>

                {/* left accent stripe */}
                <div className="res-card-stripe" style={{background:c.stripe}}/>

                {/* diagram preview */}
                <div className="res-preview">
                  <div className="res-preview-glow" style={{background:c.glowColor}}/>
                  <div className="res-badges">
                    <span className="res-free-badge">FREE</span>
                    {c.badge && <span className="res-new-badge">{c.badge}</span>}
                  </div>
                  <div className="res-dl-bubble">
                    <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M6 1v7M3 5l3 3 3-3"/><line x1="1" y1="11" x2="11" y2="11"/>
                    </svg>
                    <strong>{c.downloads}</strong> downloads
                  </div>
                  <c.Diagram />
                </div>

                {/* body */}
                <div className="res-body">
                  <div className="res-type">{c.type}</div>
                  <div className="res-title">{c.title}</div>
                  <div className="res-desc">{c.desc}</div>

                  <div className="res-divider"/>

                  {/* includes */}
                  <div className="res-includes">
                    <div className="res-includes-label">What's included</div>
                    <div className="res-includes-grid">
                      {c.includes.map(item=>(
                        <div key={item} className="res-include-item">
                          <div className="res-include-check"><CheckIcon/></div>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* meta chips */}
                  <div className="res-meta">
                    {c.meta.map(m=>(
                      <div key={m.label} className="res-meta-chip">
                        <span>{m.icon}</span>{m.label}
                      </div>
                    ))}
                  </div>

                  {/* download button */}
                  <button
                    className={`res-download-btn ${
                      state==='done'        ? 'downloaded'  :
                      state==='downloading' ? 'loading-btn' : c.btnClass
                    }`}
                    onClick={()=>state==='idle' && handleDownload(c.key, c.filename, c.content)}
                    disabled={state==='downloading'}
                  >
                    {state==='downloading' && <>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
                        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                        <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
                        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                      </svg>
                      Preparing download…
                    </>}
                    {state==='done' && <>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Downloaded successfully!
                    </>}
                    {state==='idle' && <>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                      </svg>
                      Download Free Blueprint
                    </>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="res-bottom-cta reveal">
          <div className="res-bottom-cta-inner">
            <h3>🧠 Need a Custom Architecture?</h3>
            <p>
              Want a tailored system design document for your specific project?
              I offer detailed architecture sessions and full documentation from $200.
            </p>
            <a
              href={`mailto:${EMAIL}?subject=Custom%20Architecture%20Document&body=Hi%20Alex%2C%0A%0AI'd%20like%20to%20discuss%20a%20custom%20architecture%20document.%0A%0AProject%20details%3A%0A`}
              className="res-more-btn"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="2,4 12,13 22,4"/>
              </svg>
              Request a Custom Architecture Doc
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

/* ══════════════════ FOOTER ══════════════════ */
function Footer({ scrollTo }) {
  return (
    <footer className="pf-footer">
      <div className="pf-container">
        <div className="footer-inner">
          <div className="footer-logo" onClick={()=>scrollTo('home')}>
            <div className="logo-icon"><Icons.Logo/></div>
            <span>Portfolio</span>
          </div>
          <p>© 2026 Alex Morgan. All rights reserved.</p>
          <div className="footer-social">
            {[Icons.GitHub, Icons.LinkedIn, Icons.Twitter].map((Icon,i)=>(
              <button key={i} className="footer-social-btn"><Icon/></button>
            ))}
            <a href={`mailto:${EMAIL}`} className="footer-social-btn">
              <Icons.Mail size={16}/>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ══════════════════ NAVBAR ══════════════════ */
const NAV_ITEMS  = ['home','about','portfolio','pricing','resources','contact'];
const NAV_LABELS = {home:'Home',about:'About',portfolio:'Portfolio',pricing:'Pricing',resources:'Resources',contact:'Contact'};

function Navbar({ active, scrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(()=>{
    const h = ()=>setScrolled(window.scrollY>20);
    window.addEventListener('scroll',h);
    return ()=>window.removeEventListener('scroll',h);
  },[]);
  return (
    <nav className={`pf-nav${scrolled?' scrolled':''}`}>
      <div className="pf-nav-logo" onClick={()=>scrollTo('home')}>
        <div className="logo-icon"><Icons.Logo/></div>
        <span>Portfolio</span>
      </div>
      <ul className="pf-nav-links">
        {NAV_ITEMS.map(id=>(
          <li key={id}>
            <button className={active===id?'active':''} onClick={()=>scrollTo(id)}>
              {NAV_LABELS[id]}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ══════════════════ ROOT APP ══════════════════ */
export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(()=>{
    const id = 'pf-styles';
    if (!document.getElementById(id)) {
      const el = document.createElement('style');
      el.id = id; el.textContent = STYLES;
      document.head.appendChild(el);
    }
    const handleScroll = ()=>{
      const offsets = NAV_ITEMS.map(id=>{
        const el = document.getElementById(id);
        return {id, top: el ? el.getBoundingClientRect().top : Infinity};
      });
      const current = offsets.filter(o=>o.top<=120).at(-1);
      if (current) setActiveSection(current.id);
    };
    window.addEventListener('scroll', handleScroll, {passive:true});
    return ()=>window.removeEventListener('scroll', handleScroll);
  },[]);

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
    setActiveSection(id);
  };

  return (
    <div>
      <Navbar active={activeSection} scrollTo={scrollTo}/>
      <HeroSection scrollTo={scrollTo}/>
      <AboutSection scrollTo={scrollTo}/>
      <PortfolioSection/>
      <PricingSection scrollTo={scrollTo}/>
      <ResourcesSection/>
      <ContactSection/>
      <Footer scrollTo={scrollTo}/>
    </div>
  );
}