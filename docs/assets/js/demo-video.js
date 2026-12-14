'use strict';

(() => {
  const section = document.querySelector('#demo-video');
  if (!section) return;

  const stage = section.querySelector('[data-video-stage]');
  const placeholder = section.querySelector('[data-video-placeholder]');
  const action = section.querySelector('[data-video-action]');
  const show = section.querySelector('[data-video-show]');
  const controls = section.querySelector('.demo-video__controls');
  const hide = section.querySelector('[data-video-hide]');
  const message = section.querySelector('[data-video-message]');
  if (!stage || !placeholder || !action || !show || !controls || !hide || !message) return;

  const english = document.documentElement.lang === 'en';
  const tooNarrow = english
    ? 'The video area is too narrow. Please use the direct link below.'
    : '動画を表示する幅が足りません。下の直接リンクをご利用ください。';
  const failed = english
    ? 'The video could not be displayed. Please use the direct link below.'
    : '動画を表示できませんでした。下の直接リンクをご利用ください。';
  let frame = null;

  function closeVideo(restoreFocus = false) {
    if (frame) frame.remove();
    frame = null;
    controls.hidden = true;
    placeholder.hidden = false;
    if (restoreFocus) show.focus();
  }

  function checkWidth() {
    if (frame && stage.getBoundingClientRect().width < 200) {
      const active = document.activeElement;
      const restoreFocus = active === frame || active === hide;
      closeVideo(restoreFocus);
      message.textContent = tooNarrow;
      message.hidden = false;
    }
  }

  try {
    show.addEventListener('click', () => {
      if (frame) return;
      if (stage.getBoundingClientRect().width < 200) {
        message.textContent = tooNarrow;
        message.hidden = false;
        return;
      }
      let player;
      try {
        player = document.createElement('iframe');
        player.className = 'demo-video__frame';
        player.width = '560';
        player.height = '315';
        player.loading = 'eager';
        player.title = english
          ? 'Kotoba Uke Mimamori Service Introduction Video'
          : 'ことばうけみまもりのサービス紹介動画';
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        player.allow = 'encrypted-media; picture-in-picture; fullscreen';
        player.allowFullscreen = true;
        player.src = `https://www.youtube-nocookie.com/embed/EQ9FqL-3gOs?autoplay=0&controls=1&playsinline=1&hl=${english ? 'en' : 'ja'}`;
        frame = player;
        stage.appendChild(player);
        placeholder.hidden = true;
        controls.hidden = false;
        message.hidden = true;
        hide.focus();
      } catch {
        if (player) player.remove();
        closeVideo();
        message.textContent = failed;
        message.hidden = false;
      }
    });
    hide.addEventListener('click', () => closeVideo(true));
    window.addEventListener('pagehide', () => closeVideo());
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) closeVideo();
    });
    window.addEventListener('resize', checkWidth);
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(checkWidth);
      observer.observe(stage);
    }
    message.hidden = true;
    action.hidden = false;
  } catch {
    // Keep the direct link usable if initialization fails.
    action.hidden = true;
    closeVideo();
    message.hidden = false;
  }
})();
