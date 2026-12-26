/* ==========================================================================
   codewip Marketing Site & Docs Runtime
   - Theme toggle (Dark default, Light warm stone)
   - Release metadata hydration from GitHub Releases API (with safe fallback)
   - Docs sidebar filter, scrollspy & copy-to-clipboard buttons
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    repo: 'rocketpuncher1000/codewip-releases',
    fallbackVersion: '0.5.4',
    releasesUrl: 'https://github.com/rocketpuncher1000/codewip-releases/releases',
    latestReleaseUrl: 'https://github.com/rocketpuncher1000/codewip-releases/releases/latest',
  };

  /* ------------------------------------------------------------------------
     Theme persistence (Dark default matching codewip)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('codewip-site-theme');
  if (savedTheme === 'light') {
    root.dataset.theme = 'light';
  }

  function syncThemeButtons() {
    const isLight = root.dataset.theme === 'light';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isLight));
    });
  }

  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('[data-theme-toggle]');
    if (!toggle) return;
    const nextLight = root.dataset.theme !== 'light';
    root.dataset.theme = nextLight ? 'light' : '';
    localStorage.setItem('codewip-site-theme', nextLight ? 'light' : 'dark');
    syncThemeButtons();
  });

  /* ------------------------------------------------------------------------
     Copy buttons for code blocks
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy');
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const prev = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1400);
    }).catch(() => {});
  });

  /* ------------------------------------------------------------------------
     GitHub Releases Hydration (best-effort, zero errors if repo has no release yet)
     ------------------------------------------------------------------------ */
  function hydrateReleases() {
    const verEls = document.querySelectorAll('[data-version]');
    const winLinks = document.querySelectorAll('[data-dl-windows]');
    const apkLinks = document.querySelectorAll('[data-dl-android]');
    const releaseLinks = document.querySelectorAll('[data-releases-link]');

    verEls.forEach((el) => { el.textContent = `v${CONFIG.fallbackVersion}`; });
    winLinks.forEach((el) => { el.href = CONFIG.latestReleaseUrl; });
    apkLinks.forEach((el) => { el.href = CONFIG.latestReleaseUrl; });
    releaseLinks.forEach((el) => { el.href = CONFIG.releasesUrl; });

    if (location.protocol === 'file:') return;

    fetch(`https://api.github.com/repos/${CONFIG.repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((release) => {
        if (!release || !release.tag_name) return;
        const tag = release.tag_name.startsWith('v') ? release.tag_name : `v${release.tag_name}`;
        verEls.forEach((el) => { el.textContent = tag; });
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const exe = assets.find((a) => /\.exe$/i.test(a.name));
        const apk = assets.find((a) => /\.apk$/i.test(a.name));
        if (exe && exe.browser_download_url) {
          winLinks.forEach((el) => { el.href = exe.browser_download_url; });
          const winFile = document.querySelector('[data-win-filename]');
          if (winFile) winFile.textContent = exe.name;
        }
        if (apk && apk.browser_download_url) {
          apkLinks.forEach((el) => { el.href = apk.browser_download_url; });
          const apkFile = document.querySelector('[data-apk-filename]');
          if (apkFile) apkFile.textContent = apk.name;
        }
      })
      .catch(() => {});
  }

  /* ------------------------------------------------------------------------
     Docs Sidebar Search & Active Section Scrollspy
     ------------------------------------------------------------------------ */
  function initDocs() {
    const search = document.getElementById('docsSearch');
    const navItems = Array.from(document.querySelectorAll('.docs-nav-list a'));
    if (search && navItems.length) {
      search.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        navItems.forEach((a) => {
          const match = !q || a.textContent.toLowerCase().includes(q);
          a.parentElement.style.display = match ? '' : 'none';
        });
      });
    }

    const sections = Array.from(document.querySelectorAll('.docs-section[id]'));
    if (!sections.length || !navItems.length) return;

    const byId = new Map(navItems.map((a) => [a.getAttribute('href')?.slice(1), a]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navItems.forEach((a) => a.classList.remove('active'));
          const link = byId.get(entry.target.id);
          if (link) link.classList.add('active');
        });
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  syncThemeButtons();
  hydrateReleases();
  initDocs();
})();
