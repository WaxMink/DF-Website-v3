(function () {
  const video = document.getElementById('heroVideo');
  const videoPhase = document.getElementById('videoPhase');
  const postVideoPhase = document.getElementById('postVideoPhase');

  if (!video || !videoPhase || !postVideoPhase) return;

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
