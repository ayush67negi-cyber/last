(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const progress = document.getElementById('progressTrack');
  const currentNo = document.getElementById('currentNo');
  const wash = document.getElementById('transitionWash');
  const overview = document.getElementById('overview');
  const grid = document.getElementById('overviewGrid');
  const announcer = document.getElementById('announcer');
  const names = ['Cover','Einleitung','Forschungsstand','Forschungslücke','Forschungsfragen','Frauen, Familie & Unabhängigkeit','Selbstständigkeit & Grenzen','Soft Power','Wirtschaft & Kultur','Schluss','Quellen & Literatur','Vielen Dank'];
  let active = 0;
  let busy = false;
  const bars = slides.map((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Zu Folie ${i + 1}: ${names[i]}`);
    b.addEventListener('click', () => go(i));
    progress.appendChild(b);
    return b;
  });
  slides.forEach((_, i) => {
    const card = document.createElement('button');
    card.className = 'overview-card'; card.type = 'button';
    card.innerHTML = `<span>${String(i + 1).padStart(2, '0')} / 12</span><b>${names[i]}</b>`;
    card.addEventListener('click', () => { closeOverview(); go(i); });
    grid.appendChild(card);
  });
  function go(target, origin) {
    if (busy) return;
    const next = Math.max(0, Math.min(slides.length - 1, target));
    if (next === active) return;
    busy = true;
    const old = slides[active];
    const fresh = slides[next];
    if (origin) {
      const box = origin.getBoundingClientRect();
      wash.style.setProperty('--x', `${((box.left + box.width / 2) / innerWidth) * 100}%`);
      wash.style.setProperty('--y', `${((box.top + box.height / 2) / innerHeight) * 100}%`);
    } else {
      wash.style.setProperty('--x', target > active ? '78%' : '22%');
      wash.style.setProperty('--y', '52%');
    }
    wash.classList.remove('run'); void wash.offsetWidth; wash.classList.add('run');
    old.classList.add('leaving'); old.classList.remove('active');
    fresh.classList.add('active'); fresh.setAttribute('aria-hidden', 'false');
    old.setAttribute('aria-hidden', 'true');
    active = next;
    currentNo.textContent = String(active + 1).padStart(2, '0');
    bars.forEach((bar, i) => { bar.classList.toggle('active', i <= active); bar.setAttribute('aria-current', i === active ? 'step' : 'false'); });
    [...grid.children].forEach((card, i) => card.classList.toggle('current', i === active));
    announcer.textContent = `Folie ${active + 1} von 12: ${names[active]}`;
    window.setTimeout(() => { old.classList.remove('leaving'); wash.classList.remove('run'); busy = false; }, 840);
  }
  function openOverview() { overview.classList.add('open'); overview.setAttribute('aria-hidden', 'false'); document.getElementById('overviewClose').focus(); }
  function closeOverview() { overview.classList.remove('open'); overview.setAttribute('aria-hidden', 'true'); document.getElementById('overviewOpen').focus(); }
  document.getElementById('next').addEventListener('click', () => go(active + 1));
  document.getElementById('prev').addEventListener('click', () => go(active - 1));
  document.getElementById('overviewOpen').addEventListener('click', openOverview);
  document.getElementById('overviewClose').addEventListener('click', closeOverview);
  document.querySelector('.start-button').addEventListener('click', (e) => go(Number(e.currentTarget.dataset.go), e.currentTarget));
  document.getElementById('discussionButton').addEventListener('click', () => announcer.textContent = 'Fragen und Diskussion.');
  document.getElementById('fullscreen').addEventListener('click', async () => {
    try { if (!document.fullscreenElement) await document.querySelector('.deck').requestFullscreen(); else await document.exitFullscreen(); }
    catch (_) { announcer.textContent = 'Vollbildmodus wird von diesem Browser nicht unterstützt.'; }
  });
  document.addEventListener('keydown', (e) => {
    if (overview.classList.contains('open')) { if (e.key === 'Escape') closeOverview(); return; }
    if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); go(active + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') { e.preventDefault(); go(active - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
    if (e.key.toLowerCase() === 'o') openOverview();
    if (e.key === 'Escape' && document.fullscreenElement) document.exitFullscreen();
  });
  let touchStart = null;
  document.addEventListener('touchstart', (e) => { touchStart = e.changedTouches[0].clientX; }, { passive:true });
  document.addEventListener('touchend', (e) => {
    if (touchStart === null) return;
    const delta = e.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 70) go(active + (delta < 0 ? 1 : -1));
    touchStart = null;
  }, { passive:true });
  bars[0].classList.add('active'); bars[0].setAttribute('aria-current','step');
  slides.forEach((s, i) => s.setAttribute('aria-hidden', i === 0 ? 'false' : 'true'));
  grid.children[0].classList.add('current');
})();
