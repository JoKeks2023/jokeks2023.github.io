// Alles hier ist Zugabe: Ohne JavaScript bleibt die Seite vollständig lesbar.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Sprachwahl merken, damit die Startseite danach nicht mehr umleitet
$$('[data-lang]').forEach((link) =>
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('jc-oss-lang', link.dataset.lang);
    } catch {}
  })
);

// Cursor-Glow
document.addEventListener(
  'pointermove',
  (event) => {
    if (event.pointerType === 'touch' || !(event.target instanceof Element)) return;
    let el = event.target.closest('.panel, .btn');
    while (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
      el = el.parentElement?.closest('.panel, .btn');
    }
  },
  { passive: true }
);

// Einblenden beim Scrollen
if (!reduce && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  );
  document.documentElement.classList.add('reveal-ready');
  $$('[data-reveal]').forEach((el) => observer.observe(el));
}

// Tabs im Installationsfeld
const tabs = $$('[role="tab"]');
function selectTab(tab, focus) {
  for (const t of tabs) {
    const active = t === tab;
    t.setAttribute('aria-selected', String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
  }
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[(next + tabs.length) % tabs.length], true);
  });
});
if (tabs.length) selectTab(tabs[0]);

// Befehle kopieren
$$('[data-copy]').forEach((button) => {
  const label = button.textContent;
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = button.dataset.copied;
    } catch {
      button.textContent = button.dataset.failed;
    }
    clearTimeout(timer);
    timer = setTimeout(() => (button.textContent = label), 1800);
  });
});

// Projektfilter
const filters = $$('[data-filter]');
filters.forEach((button) =>
  button.addEventListener('click', () => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    const wanted = button.dataset.filter;
    $$('[data-tags]').forEach((row) => {
      row.hidden = wanted !== 'all' && !row.dataset.tags.split(' ').includes(wanted);
      row.classList.add('is-revealed');
    });
  })
);

// Punktfeld im Hero: leuchtet nahe am Cursor in Akzentfarbe auf
const stage = document.getElementById('stage');
const canvas = document.getElementById('field');
const ctx = canvas?.getContext('2d');
if (stage && ctx) {
  const GAP = 24;
  const RADIUS = 190;
  const target = { x: -1000, y: -1000 };
  const pos = { x: -1000, y: -1000 };
  let w = 0;
  let h = 0;
  let frame = 0;
  let visible = true;
  let power = 0;
  let powerTarget = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ({ width: w, height: h } = canvas.getBoundingClientRect());
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(0);
  };

  function draw(time) {
    ctx.clearRect(0, 0, w, h);
    pos.x += (target.x - pos.x) * 0.14;
    pos.y += (target.y - pos.y) * 0.14;
    power += (powerTarget - power) * 0.08;
    for (let y = GAP / 2, j = 0; y < h; y += GAP, j++) {
      for (let x = GAP / 2, i = 0; x < w; x += GAP, i++) {
        const fy = Math.min(1, (1 - y / h) * 1.25);
        const fx = Math.min(1, (1 - Math.abs(x - w / 2) / (w * 0.62)) * 1.4);
        const fade = Math.max(0, fy) * Math.max(0, fx);
        if (fade <= 0.01) continue;
        const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(time / 1400 + i * 0.35 + j * 0.28);
        const dx = x - pos.x;
        const dy = y - pos.y;
        const d = Math.hypot(dx, dy) || 1;
        const near = d < RADIUS ? (1 - d / RADIUS) ** 2 * power : 0;
        const alpha = Math.min(1, (0.07 + wave * 0.1) * fade + near * 0.9);
        ctx.fillStyle = `rgba(255,${Math.round(255 - near * 150)},${Math.round(255 - near * 200)},${alpha})`;
        ctx.beginPath();
        ctx.arc(x + (dx / d) * near * 6, y + (dy / d) * near * 6, 0.9 + near * 1.8, 0, 6.2832);
        ctx.fill();
      }
    }
  }

  const loop = (time) => {
    draw(time);
    frame = visible ? requestAnimationFrame(loop) : 0;
  };

  resize();
  stage.classList.add('field-ready');
  addEventListener('resize', resize);

  if (!reduce) {
    addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;
        const rect = canvas.getBoundingClientRect();
        target.x = event.clientX - rect.left;
        target.y = event.clientY - rect.top;
        powerTarget = target.y < rect.height + 80 ? 1 : 0;
      },
      { passive: true }
    );
    document.documentElement.addEventListener('pointerleave', () => (powerTarget = 0));
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    }).observe(canvas);
  }
}
