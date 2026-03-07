(function () {
  const loadingOverlay = document.getElementById('loadingOverlay');
  const stage = document.getElementById('stage');
  const video = document.getElementById('heroVideo');
  const videoPhase = document.getElementById('videoPhase');
  const postVideoPhase = document.getElementById('postVideoPhase');

  if (!video || !videoPhase || !postVideoPhase) return;

  /** Preload all critical assets before revealing the page */
  const ASSETS = [
    '5-BG.png',
    '5-TEXT.png',
    '0-bg.png',
    'Discord.png',
    '5-crypt left dark.png',
    '5-crypt left.png',
    '5-crypt mid dark.png',
    '5-crypt mid.png',
    '5-crypt right dark.png',
    '5-crypt right.png'
  ];

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function loadVideo(videoEl) {
    return new Promise((resolve, reject) => {
      if (videoEl.readyState >= 3) {
        resolve();
        return;
      }
      videoEl.addEventListener('canplaythrough', () => resolve(), { once: true });
      videoEl.addEventListener('error', (e) => reject(e), { once: true });
    });
  }

  function revealPage() {
    if (stage) stage.setAttribute('aria-hidden', 'false');
    if (loadingOverlay) {
      loadingOverlay.classList.add('hidden');
      loadingOverlay.addEventListener('transitionend', () => {
        loadingOverlay.style.display = 'none';
      }, { once: true });
    }
  }

  async function preloadAll() {
    const timeout = 15000; // 15s max wait
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, timeout));

    try {
      await Promise.race([
        Promise.all([
          ...ASSETS.map(loadImage),
          loadVideo(video)
        ]),
        timeoutPromise
      ]);
      revealPage();
    } catch (err) {
      console.warn('Some assets failed to load, revealing page anyway:', err);
      revealPage();
    }
  }

  preloadAll();

  function startTransition() {
    videoPhase.classList.add('fade-out');
    postVideoPhase.setAttribute('aria-hidden', 'false');
    postVideoPhase.classList.add('visible');
  }

  video.addEventListener('ended', startTransition);

  let fallbackTimer = setTimeout(() => {
    if (!postVideoPhase.classList.contains('visible')) {
      startTransition();
    }
  }, 5000);

  video.addEventListener('playing', () => {
    clearTimeout(fallbackTimer);
  });
})();
