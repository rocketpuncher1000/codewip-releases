(function () {
  'use strict';
  const REPO = 'rocketpuncher1000/codewip-releases';

  // The same choice as the docs page.
  const page = document.documentElement;
  if (localStorage.getItem('codewip-site-theme') === 'light') page.dataset.theme = 'light';
  document.querySelector('[data-theme-toggle]').addEventListener('click', () => {
    const light = page.dataset.theme !== 'light';
    page.dataset.theme = light ? 'light' : '';
    localStorage.setItem('codewip-site-theme', light ? 'light' : 'dark');
  });

  // On an Android phone the app is the download that matters.
  if (/android/i.test(navigator.userAgent)) {
    document.querySelectorAll('.actions').forEach((row) => {
      const apk = row.querySelector('[data-dl="android"]');
      apk.classList.remove('ghost');
      row.querySelector('[data-dl="windows"]').classList.add('ghost');
      row.prepend(apk);
    });
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);

  // The demo phone.
  let timer;
  function answered(reply) {
    clearTimeout(timer);
    $('demo-ask').hidden = !!reply;
    $('demo-after').hidden = !reply;
    $('demo-dots').hidden = false;
    $('demo-reply').hidden = $('demo-again').hidden = true;
    const state = (text, kind) => {
      $('demo-state').textContent = text;
      $('demo-state').className = `pill ${kind}`;
    };
    if (!reply) return state('needs you', '');
    state('working', 'working');
    timer = setTimeout(() => {
      $('demo-dots').hidden = true;
      $('demo-reply').hidden = $('demo-again').hidden = false;
      $('demo-reply').textContent = reply;
      state('done', 'done');
    }, 1400);
  }
  document.querySelectorAll('[data-demo]').forEach((button, i) =>
    button.addEventListener('click', () => answered(i === 2 ? 'Okay, I will hold the push.' : 'Pushed to main. All done.')),
  );
  $('demo-again').addEventListener('click', () => answered(''));

  // The phone turns toward the pointer, and can be dragged right round. Eased each frame.
  const stage = $('stage');
  const pivot = $('pivot');
  const rest = { x: 4, y: -16 };
  const now = { ...rest };
  const want = { ...rest };
  let turned = 0; // 180 once flipped
  let drag = null;
  let frame = 0;
  function step() {
    now.x += (want.x - now.x) * 0.09;
    now.y += (want.y - now.y) * 0.09;
    pivot.style.transform = `rotateX(${now.x.toFixed(2)}deg) rotateY(${now.y.toFixed(2)}deg)`;
    stage.style.setProperty('--glare', `${125 + (now.y - turned) * 1.6}deg`);
    frame = Math.abs(want.x - now.x) + Math.abs(want.y - now.y) > 0.05 ? requestAnimationFrame(step) : 0;
  }
  function aim(x, y) {
    want.x = x;
    want.y = y;
    if (still) Object.assign(now, want);
    if (!frame) frame = requestAnimationFrame(step);
  }
  stage.addEventListener('pointermove', (e) => {
    if (drag) return aim(Math.max(-25, Math.min(25, drag.x - (e.clientY - drag.py) * 0.25)), drag.y + (e.clientX - drag.px) * 0.6);
    if (e.pointerType !== 'mouse' || still) return;
    const box = stage.getBoundingClientRect();
    aim(-((e.clientY - box.top) / box.height - 0.5) * 14, turned + ((e.clientX - box.left) / box.width - 0.5) * 30);
  });
  stage.addEventListener('pointerleave', () => !drag && aim(rest.x, turned + rest.y));
  pivot.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    drag = { px: e.clientX, py: e.clientY, x: want.x, y: want.y };
    pivot.classList.add('dragging');
    pivot.setPointerCapture(e.pointerId);
  });
  const drop = () => {
    if (!drag) return;
    drag = null;
    pivot.classList.remove('dragging');
    // Settles on whichever face is nearer.
    turned = Math.round(want.y / 180) * 180;
    aim(rest.x, turned + rest.y);
  };
  pivot.addEventListener('pointerup', drop);
  pivot.addEventListener('pointercancel', drop);
  $('flip').addEventListener('click', () => {
    turned += 180;
    aim(rest.x, turned + rest.y);
  });

  // PC to phone: plays through the steps while on screen; choosing a step holds it there a while.
  const link = $('link');
  const qr = $('qr');
  for (let i = 0; i < 121; i++) {
    const x = i % 11;
    const y = Math.floor(i / 11);
    const corner = (cx, cy) => x >= cx && x < cx + 4 && y >= cy && y < cy + 4;
    const eye = [[0, 0], [7, 0], [0, 7]].find(([cx, cy]) => corner(cx, cy));
    const dark = eye ? x - eye[0] === 0 || x - eye[0] === 3 || y - eye[1] === 0 || y - eye[1] === 3 : (x * 7 + y * 5 + x * y) % 3 === 0;
    qr.appendChild(document.createElement('i')).className = dark ? 'd' : '';
  }
  const phases = [
    { step: 0, label: 'not paired yet', ms: 3200 },
    { step: 1, label: 'scanning', ms: 3200 },
    { step: 1, label: 'digits match', ms: 3000 },
    { step: 2, label: 'encrypted, on your Wi-Fi', ms: 6400 },
  ];
  let phase = 0;
  let next;
  let visible = false;
  function show(i, hold) {
    clearTimeout(next);
    phase = i;
    link.dataset.phase = i;
    $('wire-label').textContent = phases[i].label;
    document.querySelectorAll('.steps li').forEach((li, n) => li.classList.toggle('on', n === phases[i].step));
    if (visible && !still) next = setTimeout(() => show((phase + 1) % phases.length), phases[i].ms + (hold || 0));
  }
  document.querySelectorAll('[data-step]').forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.step), 5000)));

  // Sections ease in as they are reached.
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('seen'), seen.unobserve(e.target))),
      { rootMargin: '0px 0px -10% 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => seen.observe(el));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) show(phase);
      else clearTimeout(next);
    }).observe(link);
  }

  // Point the buttons straight at the newest files once a release exists.
  if (location.protocol === 'file:') return;
  fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
    .then((res) => (res.ok ? res.json() : null))
    .then((release) => {
      if (!release?.tag_name) return;
      document.querySelectorAll('[data-version]').forEach((el) => (el.textContent = release.tag_name.replace(/^v/, '')));
      for (const [kind, ending] of [['windows', '.exe'], ['android', '.apk']]) {
        const file = release.assets?.find((a) => a.name.toLowerCase().endsWith(ending));
        // Only the download section: the top buttons scroll to it.
        if (file) document.querySelector(`#download [data-dl="${kind}"]`).href = file.browser_download_url;
      }
    })
    .catch(() => {});
})();
