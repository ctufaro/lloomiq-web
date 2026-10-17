// A configured demo becomes interactive; YouTube loads only when requested.
document.querySelectorAll('.use-case-video[data-youtube-url]').forEach(container => {
  let url;
  try { url = new URL(container.dataset.youtubeUrl); } catch { return; }
  if (url.protocol !== 'https:') return;
  let id;
  if (url.hostname === 'youtu.be') id = url.pathname.slice(1);
  if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
    id = url.pathname === '/watch' ? url.searchParams.get('v') : url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)$/)?.[1];
  }
  if (!/^[\w-]{11}$/.test(id || '')) return;
  const caption = container.querySelector('.use-case-video-caption');
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Play the yearbook inbox automation demo');
  caption.querySelector('.use-case-video-status').textContent = 'Play the 60-second demo';
  button.append(caption);
  container.replaceChildren(button);
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    player.title = 'Yearbook inbox automation — 60-second demo';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    container.replaceChildren(player);
    player.focus();
  }, { once: true });
});
