import { mountDragon } from './dragon';
import { create2D, createWebGL, orient, sampleDome, type Frame, type Renderer } from './particleField';

// The optical highlight is static and lives on a separate, inexpensive layer.
// Keeping it the same shape as the sphere makes the falloff follow the rim.
function paintHighlight(canvas: HTMLCanvasElement, frame: Frame) {
  const { width, height, radiusX, radiusY, centerY } = frame;
  canvas.width = Math.round(width * frame.dpr);
  canvas.height = Math.round(height * frame.dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(frame.dpr, 0, 0, frame.dpr, 0, 0);
  ctx.translate(width / 2, centerY);
  ctx.scale(radiusX, radiusY);
  const rim = ctx.createRadialGradient(0, 0, 0.7, 0, 0, 1.14);
  rim.addColorStop(0, 'rgba(145,130,225,0)');
  rim.addColorStop(0.58, 'rgba(170,156,245,.07)');
  rim.addColorStop(0.68, 'rgba(214,215,255,.30)');
  rim.addColorStop(0.73, 'rgba(160,143,248,.066)');
  rim.addColorStop(1, 'rgba(145,130,225,0)');
  ctx.fillStyle = rim;
  ctx.fillRect(-1.15, -1.15, 2.3, 1.15);
  const mask = ctx.createRadialGradient(0, -1, 0, 0, -1, 0.95);
  mask.addColorStop(0, '#fff');
  mask.addColorStop(0.55, 'rgba(255,255,255,.3)');
  mask.addColorStop(1, 'transparent');
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = mask;
  ctx.fillRect(-1.15, -1.15, 2.3, 1.15);
  ctx.resetTransform();
  ctx.globalCompositeOperation = 'lighter';
  return ctx;
}

export function mountDome(host: HTMLElement, highlight: HTMLCanvasElement, crest: HTMLElement) {
  const mark = mountDragon(crest);
  const frame: Frame = {
    rotation: new Float32Array(9), recess: new Float32Array(4), width: 0, height: 0, radiusX: 0,
    radiusY: 0, centerY: 0, dpr: 1, scale: 1,
  };
  let canvas = document.createElement('canvas');
  let renderer: Renderer | undefined;
  let mobile: boolean | undefined;
  let fallback = false;
  let pointCount = 0, liveCount = 0;
  // Capture the current pose when switching to a lower draw budget, so
  // already visible points don't jump back to their original positions.
  const cachedPose = new Float32Array(9);
  orient(cachedPose, 0, 1.08, 0.48);
  let cacheBackground = false;
  let heroHeight = 0;
  let pixelRatio = 0;
  let slowFrames = 0;
  let running = false;
  let visible = false;
  let paused = false;
  let time = 0;
  let previous = 0;
  let nextFrame = 0;
  let raf = 0;
  let targetX = 0, targetY = 0, scroll = 0;
  let x = 0, y = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function draw() {
    orient(frame.rotation, time * 0.068 + x * 0.06,
      1.08 + Math.sin(time * 0.17) * 0.055 + y * 0.045, 0.48 + x * 0.022);
    renderer?.draw(frame, 0, liveCount);
    mark.draw(x * 0.11, -y * 0.065);
  }

  function animate(now: number) {
    if (!running) return;
    // Limit high-refresh displays to 60 draws per second.
    if (now < nextFrame - 1) {
      raf = requestAnimationFrame(animate);
      return;
    }
    nextFrame = Math.max(now - 8, nextFrame) + 1000 / 60;
    const elapsed = now - previous;
    // On sustained frame misses, keep the full-resolution returns in the
    // background layer and animate only the foreground. No GPU polling.
    if (!cacheBackground) {
      slowFrames = Math.max(0, slowFrames + (elapsed > 24 ? 3 : -0.5));
      if (slowFrames >= 18) {
        cachedPose.set(frame.rotation);
        cacheBackground = true;
        resize();
      }
    }
    const dt = Math.max(0, Math.min(elapsed / 1000, 0.05));
    previous = now;
    time += dt;
    const damping = 1 - Math.exp(-4 * dt);
    x += (targetX - x) * damping;
    y += (targetY + scroll - y) * damping;
    draw();
    raf = requestAnimationFrame(animate);
  }

  function sync() {
    const next = visible && !document.hidden && !paused && !reduced.matches && !!renderer;
    if (running === next) return;
    running = next;
    cancelAnimationFrame(raf);
    if (running) {
      previous = nextFrame = performance.now();
      raf = requestAnimationFrame(animate);
    }
  }

  function disposeRenderer() {
    canvas.removeEventListener('webglcontextlost', useFallback);
    renderer?.dispose();
    renderer = undefined;
    canvas.remove();
  }

  function useFallback() {
    fallback = true;
    disposeRenderer();
    resize();
  }

  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    heroHeight = height;
    pixelRatio = window.devicePixelRatio;
    const compact = width < 720;
    if (!renderer || mobile !== compact) {
      mobile = compact;
      disposeRenderer();
      canvas = document.createElement('canvas');
      host.append(canvas);
      if (!fallback) {
        const gl = canvas.getContext('webgl2', {
          alpha: true, depth: false, antialias: false, powerPreference: 'low-power',
        });
        if (gl) {
          try {
            pointCount = compact ? 39000 : 117000;
            renderer = createWebGL(gl, sampleDome(pointCount));
            canvas.addEventListener('webglcontextlost', useFallback);
          } catch {
            return useFallback();
          }
        }
      }
      if (!renderer) {
        fallback = true;
        const ctx = canvas.getContext('2d');
        cacheBackground = true;
        pointCount = compact ? 13000 : 39000;
        if (ctx) renderer = create2D(ctx, sampleDome(pointCount));
      }
    }
    frame.width = width;
    frame.dpr = Math.min(pixelRatio, 2, Math.sqrt(5400000 / (width * height)));
    frame.scale = Math.min(1.2, Math.max(0.75, width / 1440));
    frame.radiusX = Math.min(width * (compact ? 0.64 : 0.443), height * 0.97);
    frame.radiusY = Math.min(height * 0.78, frame.radiusX * 1.36);
    frame.centerY = frame.radiusY + parseFloat(getComputedStyle(hero).paddingTop);
    // The bottom of the hero is always black. Avoid clearing and compositing
    // that part of the framebuffer every frame.
    frame.height = Math.min(height, Math.ceil(frame.centerY - frame.radiusY * 0.1));
    mark.resize();
    frame.recess[0] = 0;
    frame.recess[1] = 1 - 2 * (crest.offsetTop + crest.offsetHeight / 2) / frame.height;
    frame.recess[2] = 1.58 * crest.offsetWidth / width;
    frame.recess[3] = 1.08 * crest.offsetHeight / frame.height;
    canvas.style.height = highlight.style.height = frame.height + 'px';
    canvas.width = Math.round(width * frame.dpr);
    canvas.height = Math.round(frame.height * frame.dpr);
    const backdrop = paintHighlight(highlight, frame);
    liveCount = pointCount;
    if (cacheBackground && renderer && backdrop) {
      liveCount = Math.floor(pointCount / (fallback ? 10 : 14));
      renderer.draw({ ...frame, rotation: cachedPose }, liveCount, pointCount - liveCount);
      backdrop.drawImage(canvas, 0, 0);
      frame.dpr = Math.min(frame.dpr, compact ? 1.5 : 1);
      canvas.width = Math.round(width * frame.dpr);
      canvas.height = Math.round(frame.height * frame.dpr);
    }
    draw();
    sync();
  }

  function pointer(event: PointerEvent) {
    if (!running || event.pointerType !== 'mouse') return;
    targetX = event.clientX / frame.width * 2 - 1;
    targetY = event.clientY / heroHeight * 2 - 1;
  }
  function resetPointer() { targetX = targetY = 0; }
  function onScroll() {
    if (heroHeight) scroll = Math.min(1, window.scrollY / heroHeight) * 2;
  }
  function onPixelRatioChange() {
    if (pixelRatio !== window.devicePixelRatio) resize();
  }

  const hero = host.parentElement!;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const size = new ResizeObserver(resize);
  visibility.observe(hero);
  size.observe(host);
  size.observe(crest);
  hero.addEventListener('pointermove', pointer);
  hero.addEventListener('pointerleave', resetPointer);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onPixelRatioChange);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  return {
    pause(value: boolean) {
      paused = value;
      sync();
    },
    dispose() {
      cancelAnimationFrame(raf);
      mark.dispose();
      visibility.disconnect();
      size.disconnect();
      hero.removeEventListener('pointermove', pointer);
      hero.removeEventListener('pointerleave', resetPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onPixelRatioChange);
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      disposeRenderer();
    },
  };
}
