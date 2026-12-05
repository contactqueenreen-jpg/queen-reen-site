document.addEventListener('DOMContentLoaded', function () {
  const players = Array.from(document.querySelectorAll('.sv-episode-video[data-youtube-id]'));
  const controllers = new Map();
  players.forEach(function (player) {
    const videoId = player.dataset.youtubeId;
    const iframe = player.querySelector('iframe');
    const loadButton = player.querySelector('.sv-youtube-load');
    if (!iframe || !/^[A-Za-z0-9_-]{11}$/.test(videoId || '')) return;
    function loadYoutube(seconds) {
      const start = Math.max(0, Math.floor(Number(seconds) || 0));
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0&start=' + start;
      iframe.hidden = false;
      if (loadButton) loadButton.hidden = true;
      const scope = player.closest('.watch-media') || player.parentElement;
      const status = scope.querySelector('.sv-player-status');
      if (status) status.textContent = 'YouTube player loaded.';
      iframe.focus();
    }
    controllers.set(player, loadYoutube);
    if (loadButton) loadButton.addEventListener('click', function () { loadYoutube(0); });
  });
  document.querySelectorAll('.sv-seek').forEach(function (button) {
    button.addEventListener('click', function () {
      const target = button.dataset.player ? document.getElementById(button.dataset.player) : players[0];
      const load = controllers.get(target);
      if (!load) return;
      load(button.dataset.seek);
      target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'center'});
    });
  });
});
