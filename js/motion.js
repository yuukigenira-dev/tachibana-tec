/* =========================================================
   motion.js — スクロールでふわっと表示（みまもりの家LPの motion.js をベース、Lenisなし）
   ・IntersectionObserver で一度だけ .is-in を付ける
   ・prefers-reduced-motion: reduce / IO非対応では .motion-off を付けて全表示
   ========================================================= */
(() => {
  'use strict';
  const root = document.documentElement;
  const CONFIG = { staggerMs: 90, staggerMax: 360, rootMargin: '0px 0px -10% 0px' };
  const REVEAL = ['.eyebrow', '.h-sec', '.sec-head .lead', '.intro__text', '.card__body', '.banner__body',
    '.about__text', '.about .btn-row', '.news-list li', '.btn-row', '.biz__body', '.step__title', '.step p',
    '.prod__meta', '.cat-grid figure', '.lot', '.sub-head', '.sub-lead', '.message', '.contact-mail', '.spec-note',
    '.footer__grid > *'];
  const REVEAL_FADE = ['.profile', '.form', '.info-box'];
  const WIPE = ['.exterior', '.card__ph', '.about__ph', '.biz__ph', '.step__ph', '.prod__ph'];

  const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const off = () => { root.classList.add('motion-off'); };
  if (mqReduce.matches || !('IntersectionObserver' in window)) { off(); return; }
  mqReduce.addEventListener && mqReduce.addEventListener('change', (e) => { if (e.matches) off(); });

  const mark = (sel, attr, val) => document.querySelectorAll(sel).forEach((el) => {
    if (el.closest('.fv') || el.closest('.page-hero') || el.hasAttribute('data-reveal') || el.hasAttribute('data-wipe')) return;
    if (el.parentElement && el.parentElement.closest('[data-reveal]')) return;   // 入れ子は親だけ
    el.setAttribute(attr, val);
  });
  WIPE.forEach((s) => mark(s, 'data-wipe', ''));
  REVEAL_FADE.forEach((s) => mark(s, 'data-reveal', 'fade'));
  REVEAL.forEach((s) => mark(s, 'data-reveal', ''));

  const targets = Array.from(document.querySelectorAll('[data-reveal],[data-wipe]'));
  const io = new IntersectionObserver((entries) => {
    const inView = entries.filter((e) => e.isIntersecting).sort((a, b) =>
      (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);
    inView.forEach((e, i) => {
      const el = e.target;
      io.unobserve(el);
      const d = Math.min(i * CONFIG.staggerMs, CONFIG.staggerMax);
      el.style.setProperty('--mo-d', d + 'ms');
      el.classList.add('is-in');
      setTimeout(() => el.classList.add('is-done'), (el.hasAttribute('data-wipe') ? 1900 : 1300) + d);
    });
  }, { rootMargin: CONFIG.rootMargin, threshold: 0 });
  targets.forEach((el) => io.observe(el));
})();
