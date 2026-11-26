/* ハンバーガーメニュー・トップへ戻る・お問い合わせフォーム（送信先未接続） */
(() => {
  'use strict';
  /* ---------- メニュー ---------- */
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('gnav');
  if (btn && nav) {
    const mq = window.matchMedia('(max-width: 900px)');
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('.menu-btn__label').textContent = open ? 'CLOSE' : 'MENU';
      btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open && mq.matches);
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    mq.addEventListener && mq.addEventListener('change', () => set(false));
  }

  /* ---------- トップへ戻る（燕彩 to-top.js と同じ動き） ---------- */
  const tt = document.querySelector('.to-top');
  if (tt) {
    const u = () => tt.classList.toggle('is-show', window.scrollY > window.innerHeight * 0.6);
    window.addEventListener('scroll', u, { passive: true }); u();
    tt.addEventListener('click', () => {
      const r = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: r ? 'auto' : 'smooth' });
      const s = document.querySelector('.skip-target'); if (s) s.focus({ preventScroll: true });
    });
  }

  /* ---------- お問い合わせフォーム ----------
     送信先（action）は未接続。FORM_ENDPOINT が決まったら form の action に設定し、下の preventDefault を外す。 */
  const form = document.querySelector('.js-contact');
  if (form) {
    form.setAttribute('novalidate', '');
    const fields = Array.from(form.querySelectorAll('[required]'));
    const check = (el) => {
      const ok = el.checkValidity();
      const wrap = el.closest('.field, .agree');
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (wrap) wrap.classList.toggle('is-error', !ok);
      return ok;
    };
    fields.forEach((el) => el.addEventListener(el.type === 'checkbox' ? 'change' : 'blur', () => check(el)));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = fields.filter((el) => !check(el));
      if (bad.length) { bad[0].focus(); return; }
      // 送信先未接続：ここで fetch(FORM_ENDPOINT, …) を行う
    });
  }
})();
