import { dragon } from '../data/brand';
import { pointProgram, sprite, STRIDE } from './particleField';

// Read only the opaque artwork from the same lossless source as the header.
// Three mask pixels per CSS pixel keep the whisker and gear teeth separate.
function sampleDragon(image: HTMLImageElement, width: number, height: number) {
  const mask = document.createElement('canvas');
  const w = mask.width = width * 3;
  const h = mask.height = height * 3;
  const ctx = mask.getContext('2d', { willReadFrequently: true })!;
  const margin = Math.round(w * 0.04);
  ctx.drawImage(image, dragon.x, dragon.y, dragon.width, dragon.height,
    margin, margin * h / w, w - 2 * margin, h - 2 * margin * h / w);
  const rgba = ctx.getImageData(0, 0, w, h).data;
  const alpha = (x: number, y: number) => rgba[(y * w + x) * 4 + 3];
  const occupied = new Uint8Array(w * h);
  const samples: number[] = [];
  let seed = 1297;
  const random = () => {
    seed = Math.imul(seed, 16807) >>> 0;
    return seed / 4294967296;
  };

  function place(x: number, y: number, edge: boolean) {
    const i = Math.round(x), j = Math.round(y);
    if (occupied[j * w + i]) return;
    // Deterministic spacing around all outside and inside contours.
    const distance = edge ? 3 : 4;
    for (let v = -distance; v <= distance; v++) {
      for (let u = -distance; u <= distance; u++) {
        if (u * u + v * v <= distance * distance) occupied[(j + v) * w + i + u] = 1;
      }
    }
    const px = (x + 0.5) / w - 0.5;
    const py = 0.5 - (y + 0.5) / h;
    // Convex relief with a recessed edge. Depth is in units of mark width.
    const z = 0.13 - (px * px + py * py) * 0.32 + (edge ? 0 : random() * 0.042);
    // Cool overhead light, stronger on the raised face than at the sides.
    const relief = 0.8 + 1.9 * z + 0.42 * py - 0.14 * px;
    const size = edge ? 1.56 + random() * 0.46 : 1.48 + random() * 0.79;
    const light = edge ? 1.2 + random() * 0.44 : (0.69 + random() * 0.62) * relief;
    const tint = !edge && random() < 0.12 ? 1 : random() * 0.1;
    samples.push(px, py, z, size, light, tint);
  }

  // Interpolate the 50% alpha crossings in both axes for subpixel edges.
  for (let y = 1; y < h; y++) {
    for (let x = 1; x < w; x++) {
      const a = alpha(x, y), left = alpha(x - 1, y), above = alpha(x, y - 1);
      if ((a >= 128) !== (left >= 128)) place(x - (a - 127.5) / (a - left), y, true);
      if ((a >= 128) !== (above >= 128)) place(x, y - (a - 127.5) / (a - above), true);
    }
  }
  // Fill broad strokes more sparsely. Never inject noise into negative space.
  for (let i = 0; i < w * h / 3; i++) {
    const x = Math.floor(random() * w), y = Math.floor(random() * h);
    if (alpha(x, y) > 240) place(x, y, false);
  }
  return new Float32Array(samples);
}

const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 material;
uniform vec2 view;
uniform float density;
out vec3 radiance;
out float focus;

void main() {
  vec2 p = position.xy + position.z * view;
  gl_Position = vec4(2. * p, 0., 1.);
  gl_PointSize = material.x * density;
  focus = 0.;
  vec3 tint = mix(vec3(.94, .96, 1.), vec3(.63, .43, 1.), material.z);
  radiance = tint * material.y;
}`;

type Pass = { draw(x: number, y: number): void; dispose(): void };

function webglPass(gl: WebGL2RenderingContext, samples: Float32Array, dpr: number): Pass {
  const pass = pointProgram(gl, samples, vertex);
  const view = gl.getUniformLocation(pass.program, 'view');
  gl.uniform1f(gl.getUniformLocation(pass.program, 'density'), dpr);
  return {
    draw(x, y) {
      gl.uniform2f(view, x, y);
      pass.draw();
    },
    dispose: pass.dispose,
  };
}

function spritePass(ctx: CanvasRenderingContext2D, samples: Float32Array, dpr: number): Pass {
  const { width, height } = ctx.canvas;
  const white = sprite('#f0f5ff'), violet = sprite('#a16eff');
  ctx.globalCompositeOperation = 'lighter';
  return {
    draw(x, y) {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < samples.length; i += STRIDE) {
        const z = samples[i + 2], size = samples[i + 3] * dpr;
        const px = (0.5 + samples[i] + x * z) * width;
        const py = (0.5 - samples[i + 1] - y * z) * height;
        ctx.globalAlpha = Math.min(1, samples[i + 4]);
        ctx.drawImage(samples[i + 5] > 0.5 ? violet : white, px - size / 2, py - size / 2, size, size);
      }
    },
    dispose() {},
  };
}

// A small independent framebuffer keeps the outline at full resolution even
// when the surrounding dome reduces its live draw budget.
export function mountDragon(host: HTMLElement) {
  const image = new Image();
  let canvas: HTMLCanvasElement | undefined;
  let pass: Pass | undefined;
  let fallback = false;
  let ready = false;
  let lastX = 0, lastY = 0;

  function release() {
    pass?.dispose();
    pass = undefined;
    canvas?.removeEventListener('webglcontextlost', useFallback);
    canvas?.remove();
    canvas = undefined;
  }

  function useFallback() {
    fallback = true;
    release();
    resize();
  }

  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!ready || !width || !height) return;
    // Supersample even on 1× displays to keep thin edges from shimmering.
    const dpr = 2;
    const w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (canvas?.width === w && canvas.height === h) return;
    pass?.dispose();
    if (!canvas) {
      canvas = document.createElement('canvas');
      host.append(canvas);
    }
    canvas.width = w;
    canvas.height = h;
    const samples = sampleDragon(image, width, height);
    const gl = !fallback && canvas.getContext('webgl2', {
      depth: false, antialias: false, powerPreference: 'low-power',
    });
    if (gl) {
      try {
        pass = webglPass(gl, samples, dpr);
        canvas.addEventListener('webglcontextlost', useFallback);
      } catch {
        return useFallback();
      }
    } else {
      const ctx = canvas.getContext('2d');
      if (ctx) pass = spritePass(ctx, samples, dpr);
    }
    pass?.draw(lastX, lastY);
  }

  image.onload = () => {
    ready = true;
    resize();
  };
  image.src = dragon.src;

  return {
    resize,
    draw(x: number, y: number) {
      // Hold the last frame once the damped pointer movement settles.
      if (Math.abs(x - lastX) + Math.abs(y - lastY) < 0.0005) return;
      lastX = x;
      lastY = y;
      pass?.draw(x, y);
    },
    dispose() {
      image.onload = null;
      release();
    },
  };
}
