function bindTarotTilt(layout) {
  const perspective = layout.querySelector('.perspective');
  const card = layout.querySelector('.card');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  perspective.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reduceMotion.matches) return;

    const bounds = perspective.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty('--tilt-x', `${(y - .5) * -13}deg`);
    card.style.setProperty('--tilt-y', `${(x - .5) * 17}deg`);
    card.style.setProperty('--light-x', `${x * 100}%`);
    card.style.setProperty('--light-y', `${y * 100}%`);
  });

  perspective.addEventListener('pointerleave', () => {
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
    card.style.removeProperty('--light-x');
    card.style.removeProperty('--light-y');
  });
}

document.querySelectorAll('.tarot-layout').forEach(bindTarotTilt);

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const trigger = event.target.closest?.('a.download-poster');
  if (!trigger || !window.HTMLDialogElement?.prototype.showModal) return;

  const template = trigger.closest('.tarot-layout').querySelector('.poster-preview-template');
  if (!template) return;

  const preview = template.content.firstElementChild.cloneNode(true);
  const image = preview.querySelector('img');
  const status = preview.querySelector('.poster-preview-status');
  image.addEventListener('load', () => {
    status.hidden = true;
    image.hidden = false;
  });
  image.addEventListener('error', () => {
    status.textContent = '暂时打不开收藏图。可以点「保存图片」重试。';
  });
  preview.querySelector('[download]').href = trigger.href;
  preview.addEventListener('close', () => preview.remove(), { once: true });

  document.body.append(preview);
  preview.showModal();
  image.src = trigger.href;
  event.preventDefault();
});
