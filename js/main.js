document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.cta-button');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    let lastRippleTime = 0;

    const spawnRipple = (clientX, clientY) => {
      const rect = btn.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'cta-ripple';
      ripple.style.setProperty('--ripple-x', `${x}px`);
      ripple.style.setProperty('--ripple-y', `${y}px`);

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    btn.addEventListener('pointerenter', (e) => {
      lastRippleTime = performance.now();
      spawnRipple(e.clientX, e.clientY);
    });

    btn.addEventListener('pointermove', (e) => {
      const now = performance.now();
      if (now - lastRippleTime > 260) {
        lastRippleTime = now;
        spawnRipple(e.clientX, e.clientY);
      }
    });
  });
});
