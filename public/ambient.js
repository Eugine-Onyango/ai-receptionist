/* ==========================================================================
   Sprint 21 + Effect Picker: Interactive Ambient Canvas
   Modes: constellation | dental | bubbles | off
   Adapts to Dark Mode & Clinical Light Mode, saved in localStorage.
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'amani-bg-effect';
  const VALID_MODES = ['constellation', 'dental', 'bubbles', 'off'];

  const canvas = document.getElementById('ambientCanvas');
  const ambientBg = document.querySelector('.ambient-bg');
  const pickerBtn = document.getElementById('ambientPickerBtn');
  const pickerMenu = document.getElementById('ambientPickerMenu');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let pointer = { x: null, y: null, active: false };
  let mode = 'constellation';

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_MODES.includes(saved)) mode = saved;
  } catch { /* ignore */ }

  function getPalette() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    if (theme === 'light') {
      return {
        nodePrimary: '5, 150, 105',
        nodeAccent: '2, 132, 199',
        toothRGB: '14, 116, 144',
        sparkleRGB: '5, 150, 105',
        lineRGB: '14, 116, 144',
        nodeAlpha: 0.28,
        lineAlpha: 0.11,
        pointerAlpha: 0.18,
        glowAlpha: 0.08,
        toothAlpha: 0.18
      };
    }
    return {
      nodePrimary: '16, 185, 129',
      nodeAccent: '56, 189, 248',
      toothRGB: '186, 230, 253',
      sparkleRGB: '110, 231, 183',
      lineRGB: '56, 189, 248',
      nodeAlpha: 0.42,
      lineAlpha: 0.14,
      pointerAlpha: 0.26,
      glowAlpha: 0.12,
      toothAlpha: 0.22
    };
  }

  function targetParticleCount() {
    if (mode === 'dental') return width < 640 ? 16 : 26;
    if (mode === 'bubbles') return width < 640 ? 18 : 30;
    return width < 640 ? 28 : width < 1024 ? 46 : 64;
  }

  function createParticle() {
    const isAccent = Math.random() > 0.45;
    if (mode === 'dental') {
      return {
        kind: Math.random() > 0.45 ? 'tooth' : 'sparkle',
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 800),
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(0.16 + Math.random() * 0.24),
        size: 11 + Math.random() * 14,
        rot: (Math.random() - 0.5) * 0.45,
        rotSpeed: (Math.random() - 0.5) * 0.004,
        phase: Math.random() * Math.PI * 2,
        isAccent
      };
    }
    if (mode === 'bubbles') {
      return {
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 800),
        vx: (Math.random() - 0.5) * 0.16,
        vy: -(0.2 + Math.random() * 0.34),
        r: 7 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        isAccent
      };
    }
    return {
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 800),
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + Math.random() * 1.9,
      isAccent,
      phase: Math.random() * Math.PI * 2
    };
  }

  function rebuildParticles() {
    particles = [];
    const count = targetParticleCount();
    for (let i = 0; i < count; i++) particles.push(createParticle());
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = targetParticleCount();
    if (particles.length > target) particles.length = target;
    else {
      while (particles.length < target) particles.push(createParticle());
    }
  }

  function drawTooth(x, y, size, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const s = size / 24;
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-7, -9);
    ctx.bezierCurveTo(-11, -9, -11, -1, -8, 4);
    ctx.bezierCurveTo(-7, 7, -6, 12, -3.5, 12);
    ctx.bezierCurveTo(-1.5, 12, -1.5, 5, 0, 5);
    ctx.bezierCurveTo(1.5, 5, 1.5, 12, 3.5, 12);
    ctx.bezierCurveTo(6, 12, 7, 7, 8, 4);
    ctx.bezierCurveTo(11, -1, 11, -9, 7, -9);
    ctx.bezierCurveTo(4, -9, 2.5, -7, 0, -7);
    ctx.bezierCurveTo(-2.5, -7, -4, -9, -7, -9);
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawSparkle(x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    const r = size * 0.45;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawConstellation(palette, animate) {
    const linkDist = width < 640 ? 95 : 135;
    const pointerDist = 170;

    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 190);
      grad.addColorStop(0, `rgba(${palette.nodeAccent}, ${palette.glowAlpha})`);
      grad.addColorStop(1, `rgba(${palette.nodeAccent}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 190, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.015;
        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;
      }
      const rgb = p.isAccent ? palette.nodeAccent : palette.nodePrimary;
      const pulse = 0.78 + 0.22 * Math.sin(p.phase);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${(palette.nodeAlpha * pulse).toFixed(3)})`;
      ctx.fill();
    }

    ctx.lineWidth = 0.85;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * palette.lineAlpha;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${palette.lineRGB}, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }
      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (dist < pointerDist) {
          const alpha = (1 - dist / pointerDist) * palette.pointerAlpha;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${palette.nodePrimary}, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }
    }
  }

  function drawDental(palette, animate) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (animate) {
        p.x += p.vx + Math.sin(p.phase) * 0.12;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.phase += 0.02;
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 30;
        else if (p.x > width + 30) p.x = -30;
      }
      const pulse = 0.65 + 0.35 * Math.sin(p.phase);
      if (p.kind === 'tooth') {
        drawTooth(p.x, p.y, p.size, p.rot, `rgba(${palette.toothRGB}, ${(palette.toothAlpha * pulse).toFixed(3)})`);
      } else {
        drawSparkle(p.x, p.y, p.size * 0.9, `rgba(${palette.sparkleRGB}, ${(palette.nodeAlpha * pulse).toFixed(3)})`);
      }
    }
  }

  function drawBubbles(palette, animate) {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (animate) {
        p.x += p.vx + Math.sin(p.phase) * 0.16;
        p.y += p.vy;
        p.phase += 0.018;
        if (p.y < -36) {
          p.y = height + 36;
          p.x = Math.random() * width;
        }
      }
      const rgb = p.isAccent ? palette.nodeAccent : palette.nodePrimary;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, 0.06)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${rgb}, 0.2)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function drawFrame(animate) {
    ctx.clearRect(0, 0, width, height);
    if (mode === 'off') return;
    const palette = getPalette();
    if (mode === 'dental') drawDental(palette, animate);
    else if (mode === 'bubbles') drawBubbles(palette, animate);
    else drawConstellation(palette, animate);
  }

  function start() {
    if (rafId !== null) return;
    if (mode === 'off') {
      ctx.clearRect(0, 0, width, height);
      return;
    }
    if (reducedMotionQuery.matches || document.hidden) {
      drawFrame(false);
      return;
    }
    const loop = () => {
      if (document.hidden || reducedMotionQuery.matches || mode === 'off') {
        stop();
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function applyMode(nextMode) {
    if (!VALID_MODES.includes(nextMode)) return;
    mode = nextMode;
    try { localStorage.setItem(STORAGE_KEY, mode); } catch { /* ignore */ }
    if (ambientBg) ambientBg.classList.toggle('ambient-off', mode === 'off');
    if (pickerMenu) {
      pickerMenu.querySelectorAll('[data-bg-mode]').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-bg-mode') === mode);
      });
    }
    stop();
    rebuildParticles();
    drawFrame(false);
    start();
  }

  if (pickerBtn && pickerMenu) {
    pickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = pickerMenu.classList.contains('hidden');
      pickerMenu.classList.toggle('hidden', !willOpen);
      pickerBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    pickerMenu.addEventListener('click', (e) => {
      const option = e.target.closest('[data-bg-mode]');
      if (!option) return;
      applyMode(option.getAttribute('data-bg-mode'));
      pickerMenu.classList.add('hidden');
      pickerBtn.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', (e) => {
      if (!pickerMenu.classList.contains('hidden') && !pickerMenu.contains(e.target) && !pickerBtn.contains(e.target)) {
        pickerMenu.classList.add('hidden');
        pickerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  window.addEventListener('resize', () => {
    resize();
    if (reducedMotionQuery.matches) drawFrame(false);
  });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', () => { pointer.active = false; });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => { stop(); start(); });
  }

  if (typeof MutationObserver === 'function') {
    const observer = new MutationObserver(() => { if (rafId === null) drawFrame(false); });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  resize();
  applyMode(mode);
})();
