/* ==========================================================================
   Sprint 21: Lightweight Interactive Constellation / Particle Canvas
   Adapts to Dark Mode (emerald + cyan) and Clinical Light Mode (mint + sky)
   Pauses when tab is hidden and respects prefers-reduced-motion.
   ========================================================================== */

(function () {
  const canvas = document.getElementById('ambientCanvas');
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

  function getPalette() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    if (theme === 'light') {
      return {
        nodePrimary: '5, 150, 105',   // soft emerald/mint
        nodeAccent: '2, 132, 199',    // sky blue
        lineRGB: '14, 116, 144',
        nodeAlpha: 0.28,
        lineAlpha: 0.11,
        pointerAlpha: 0.18,
        glowAlpha: 0.08
      };
    }
    return {
      nodePrimary: '16, 185, 129',    // vibrant emerald
      nodeAccent: '56, 189, 248',     // crisp cyan
      lineRGB: '56, 189, 248',
      nodeAlpha: 0.42,
      lineAlpha: 0.14,
      pointerAlpha: 0.26,
      glowAlpha: 0.12
    };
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

    // Keep particle density gentle for smooth mobile performance
    const targetCount = width < 640 ? 28 : width < 1024 ? 46 : 64;
    if (particles.length > targetCount) {
      particles.length = targetCount;
    } else {
      while (particles.length < targetCount) {
        particles.push(createParticle());
      }
    }
  }

  function createParticle() {
    const isAccent = Math.random() > 0.45;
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

  function drawFrame(animate) {
    const palette = getPalette();
    ctx.clearRect(0, 0, width, height);

    const linkDist = width < 640 ? 95 : 135;
    const pointerDist = 170;

    // Soft radial glow around pointer
    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const grad = ctx.createRadialGradient(
        pointer.x, pointer.y, 0,
        pointer.x, pointer.y, 190
      );
      grad.addColorStop(0, `rgba(${palette.nodeAccent}, ${palette.glowAlpha})`);
      grad.addColorStop(1, `rgba(${palette.nodeAccent}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 190, 0, Math.PI * 2);
      ctx.fill();
    }

    // Move & draw nodes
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

    // Draw subtle constellation lines
    ctx.lineWidth = 0.85;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * palette.lineAlpha;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${palette.lineRGB}, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      // Connect nearby particles softly to the pointer
      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const dx = a.x - pointer.x;
        const dy = a.y - pointer.y;
        const dist = Math.hypot(dx, dy);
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

  function start() {
    if (rafId !== null) return;
    if (reducedMotionQuery.matches || document.hidden) {
      drawFrame(false);
      return;
    }
    const loop = () => {
      if (document.hidden || reducedMotionQuery.matches) {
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

  window.addEventListener('resize', () => {
    resize();
    if (reducedMotionQuery.matches) drawFrame(false);
  });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', () => {
      stop();
      start();
    });
  }

  // Re-tint instantly when user toggles Light / Dark mode
  if (typeof MutationObserver === 'function') {
    const observer = new MutationObserver(() => {
      if (rafId === null) drawFrame(false);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });
  }

  resize();
  start();
})();
