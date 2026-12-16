// 校园照片轮播独立于选餐数据；不写入浏览器存储。
(() => {
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;
  const hero = carousel.closest('#hero');
  const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
  const dots = [...carousel.querySelectorAll('[data-carousel-dot]')];
  // 撕纸边缘随每张照片走，图宽不足时让底纸自然延伸。
  const edge = carousel.querySelector('.paper-edge');
  const shade = carousel.querySelector('.campus-photo-shade');
  slides.forEach(slide => {
    const img = slide.querySelector('img');
    const fit = () => {
      if (img.naturalHeight) slide.style.setProperty('--img-ratio', img.naturalWidth / img.naturalHeight);
    };
    if (img.complete) fit();
    else img.addEventListener('load', fit, { once: true });
    slide.append(shade.cloneNode(true), edge.cloneNode(true));
  });
  shade.remove();
  edge.remove();
  const status = carousel.querySelector('.carousel-status');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 5000;
  let current = 0, timer, hovered = false, focused = false, touch;

  function schedule() {
    clearTimeout(timer);
    const playing = !motion.matches && !hovered && !focused && !document.hidden && !hero.hidden && !document.querySelector('dialog[open]');
    carousel.dataset.carouselState = playing ? 'playing' : 'paused';
    if (playing) timer = setTimeout(() => show(current + 1), interval);
  }

  function show(index, announce = false) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach((dot, i) => {
      if (i === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    carousel.dataset.activeSlide = String(current);
    if (announce) status.textContent = `第 ${current + 1} 张，共 ${slides.length} 张：${slides[current].querySelector('img').alt}`;
    schedule();
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i, true)));
  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'touch') { hovered = true; schedule(); }
  });
  carousel.addEventListener('pointerleave', () => { hovered = false; schedule(); });
  carousel.addEventListener('focusin', event => { focused = event.target.matches(':focus-visible'); schedule(); });
  carousel.addEventListener('focusout', event => {
    focused = carousel.contains(event.relatedTarget) && event.relatedTarget.matches(':focus-visible');
    schedule();
  });
  carousel.addEventListener('keydown', event => {
    if (!event.target.closest('.carousel-dots')) return;
    focused = true; schedule();
    const change = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (change) { event.preventDefault(); show(current + change, true); }
  });
  carousel.addEventListener('pointerdown', event => {
    focused = false; schedule();
    if (event.pointerType === 'touch' && !event.target.closest('button, a')) touch = { x: event.clientX, y: event.clientY };
  });
  carousel.addEventListener('pointerup', event => {
    if (!touch || event.pointerType !== 'touch') return;
    const dx = event.clientX - touch.x, dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1), true);
  });
  carousel.addEventListener('pointercancel', () => { touch = null; });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  new MutationObserver(schedule).observe(hero, { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(schedule).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
  window.addEventListener('pagehide', () => clearTimeout(timer));
  window.addEventListener('pageshow', schedule);
  carousel.querySelector('.carousel-dots').hidden = false;
  show(0);
})();
