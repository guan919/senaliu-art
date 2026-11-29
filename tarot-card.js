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
