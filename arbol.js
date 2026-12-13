'use strict';
const scene = document.querySelector('#scene');
const controls = document.querySelector('#controls');
const lights = document.querySelector('#lights');
const snow = document.querySelector('#snow');
const flakes = document.querySelector('#flakes');
const greeting = document.querySelector('#greeting');

function toggle(button) {
  const active = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(active));
  return active;
}
lights.addEventListener('click', () => {
  const active = toggle(lights);
  scene.classList.toggle('is-lit', active);
  greeting.textContent = active ? '¡Feliz Navidad!' : 'Luces apagadas.';
});
snow.addEventListener('click', () => {
  if (!toggle(snow)) {
    flakes.replaceChildren();
    return;
  }
  const layer = document.createDocumentFragment();
  for (let i = 0; i < 36; i++) {
    const flake = document.createElement('span');
    flake.className = 'flake';
    const values = {
      left: (i * 37 % 100) + '%', top: (i * 53 % 100) + '%',
      size: (2 + i % 4) + 'px', time: (7 + i % 8) + 's',
      delay: -(i * 1.71 % 13) + 's', drift: ((i % 7 - 3) * 11) + 'px'
    };
    for (const [key, value] of Object.entries(values)) flake.style.setProperty('--' + key, value);
    layer.append(flake);
  }
  flakes.replaceChildren(layer);
});
controls.addEventListener('change', (event) => {
  if (event.target.name === 'palette') scene.dataset.palette = event.target.value;
});
controls.disabled = false;
