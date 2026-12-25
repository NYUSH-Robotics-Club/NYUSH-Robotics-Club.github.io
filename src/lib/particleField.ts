// Interleaved position, diameter (CSS pixels), reflectance and violet tint.
// A fixed seed gives the still frame and both renderers the same scan pattern.
export const STRIDE = 6;

export function sampleDome(count: number) {
  const points = new Float32Array(count * STRIDE);
  let seed = 301;
  const random = () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let i = 0; i < points.length; i += STRIDE) {
    const longitude = random() * 2 * Math.PI;
    const layer = random();
    const scan = layer < 0.66;
    const dust = layer > 0.865;
    const ring = Math.floor(random() * 154);
    // Closely spaced returns follow gently undulating latitudes. The other
    // samples fill in the surface and break up the silhouette of the sphere.
    const ripple = Math.sin(3 * longitude + ring * 0.045) * 0.047
      + Math.sin(5 * longitude - ring * 0.05) * 0.015;
    const latitude = scan
      ? 0.12 + ring * 0.018 + ripple + (random() - 0.5) * 0.0012
      : Math.acos(1 - random() * 2);
    const radius = dust ? 1 + 0.275 * random() ** 2.6
      : scan ? 1 : 1 + (random() - 0.5) * 0.065;
    const radial = radius * Math.sin(latitude);
    // Lead with brighter moving returns so a smaller live buffer keeps its depth.
    const glint = random() ** (i < points.length * 0.1 ? 3 : 15);
    points[i] = radial * Math.cos(longitude);
    points[i + 1] = radius * Math.cos(latitude);
    points[i + 2] = radial * Math.sin(longitude);
    points[i + 3] = 0.64 + 0.86 * random() + glint * 1.12;
    points[i + 4] = (0.26 + random() * 0.74 + glint) *
      (scan ? (ring % 13 < 3 ? 3.1 : 1.2) : dust ? 1.1 : 0.92);
    points[i + 5] = random() < 0.087 || (scan && ring % 13 < 2) ? 1 : random() * 0.12;
  }
  return points;
}

// Column-major rotation: spin the returns about their tilted polar axis.
export function orient(matrix: Float32Array, spin: number, tilt: number, roll: number) {
  const c = Math.cos(spin), s = Math.sin(spin);
  const a = Math.cos(tilt), b = Math.sin(tilt);
  const u = Math.cos(roll), v = Math.sin(roll);
  matrix[0] = u * c - v * b * s;
  matrix[1] = v * c + u * b * s;
  matrix[2] = -a * s;
  matrix[3] = -v * a;
  matrix[4] = u * a;
  matrix[5] = b;
  matrix[6] = u * s + v * b * c;
  matrix[7] = v * s - u * b * c;
  matrix[8] = a * c;
}

export interface Frame {
  rotation: Float32Array;
  width: number;
  height: number;
  radiusX: number;
  radiusY: number;
  centerY: number;
  dpr: number;
  scale: number;
  // Projected center and radii of the clear space under the foreground mark.
  recess: Float32Array;
}

export interface Renderer {
  draw(frame: Frame, start: number, count: number): void;
  dispose(): void;
}

const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 material;
uniform mat3 rotation;
uniform vec3 viewport;
uniform float scale;
uniform vec4 recess;
out vec3 radiance;
out float focus;

void main() {
  vec3 p = rotation * position;
  vec2 clip = p.xy * viewport.xy + vec2(0., viewport.z);
  gl_Position = vec4(clip, 0., 1.);
  float r = length(p.xy);
  if (r < .49 || p.y < .12) {
    gl_Position = vec4(2., 2., 0., 1.);
    gl_PointSize = 1.;
    return;
  }
  float edge = 1. - smoothstep(.94, 1.23, r);
  float interior = smoothstep(.49, .963, r);
  float fade = edge * interior * smoothstep(.12, .85, p.y);
  fade *= 1. - smoothstep(.82, 1., abs(clip.x));
  vec2 offset = (clip - recess.xy) / recess.zw;
  fade *= .092 + .908 * smoothstep(.53, 1.44, length(offset));
  float limb = exp(-abs(r - 1.) * 51.);
  float specular = exp(-p.x * p.x * 14.);
  float light = fade * (.54 + .58 * limb + specular * (.3 + .9 * limb));
  focus = smoothstep(.18, .78, abs(p.z - .22));
  float size = material.x * (1. + p.z * .27);
  gl_PointSize = max(1.5, scale * (size + 1.1 * focus + .72));
  vec3 tint = mix(vec3(.88, .91, 1.), vec3(.49, .24, 1.), material.z);
  radiance = tint * material.y * light * (1. - .78 * focus);
}`;

const fragment = `#version 300 es
precision mediump float;
in vec3 radiance;
in float focus;
out vec4 color;

void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  float coverage = 1. - smoothstep(.32 - .31 * focus, 1., d);
  color = vec4(radiance * coverage, radiance.b * coverage);
}`;

// Both layers share the point layout and anti-aliased fragment shader.
export function pointProgram(gl: WebGL2RenderingContext, points: Float32Array, source: string) {
  const program = gl.createProgram()!;
  function attach(type: number, source: string) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, source);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const error = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(error || 'WebGL shader link failed');
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  for (let i = 0; i < 2; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, STRIDE * 4, i * 12);
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  return {
    program,
    draw(start = 0, count = points.length / STRIDE) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, start, count);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export function createWebGL(gl: WebGL2RenderingContext, points: Float32Array): Renderer {
  const pass = pointProgram(gl, points, vertex);
  const rotation = gl.getUniformLocation(pass.program, 'rotation');
  const viewport = gl.getUniformLocation(pass.program, 'viewport');
  const scale = gl.getUniformLocation(pass.program, 'scale');
  const recess = gl.getUniformLocation(pass.program, 'recess');
  return {
    draw(frame, start, count) {
      gl.uniform4fv(recess, frame.recess);
      gl.uniformMatrix3fv(rotation, false, frame.rotation);
      gl.uniform3f(viewport, 2 * frame.radiusX / frame.width,
        2 * frame.radiusY / frame.height, 1 - 2 * frame.centerY / frame.height);
      gl.uniform1f(scale, frame.scale * frame.dpr);
      pass.draw(start, count);
    },
    dispose: pass.dispose,
  };
}

function smoothstep(low: number, high: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - low) / (high - low)));
  return t * t * (3 - 2 * t);
}

// Soft sprites are rasterized once, not once per return per animation frame.
export function sprite(color: string) {
  const stamp = document.createElement('canvas');
  stamp.width = stamp.height = 12;
  const ctx = stamp.getContext('2d')!;
  const gradient = ctx.createRadialGradient(6, 6, 0, 6, 6, 6);
  gradient.addColorStop(0.32, color);
  gradient.addColorStop(1, color + '00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 12, 12);
  return stamp;
}

export function create2D(ctx: CanvasRenderingContext2D, points: Float32Array): Renderer {
  const silver = sprite('#e1e8ff');
  const violet = sprite('#9060ff');
  return {
    draw({ rotation: m, width, height, dpr, radiusX, radiusY, centerY, scale, recess }, start, count) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = start * STRIDE; i < (start + count) * STRIDE; i += STRIDE) {
        const u = points[i], v = points[i + 1], w = points[i + 2];
        const y = u * m[1] + v * m[4] + w * m[7];
        if (y < 0.12) continue;
        const x = u * m[0] + v * m[3] + w * m[6];
        const r = Math.sqrt(x * x + y * y);
        if (r < 0.49) continue;
        const z = u * m[2] + v * m[5] + w * m[8];
        const focus = smoothstep(0.18, 0.78, Math.abs(z - 0.22));
        const fade = (1 - smoothstep(0.94, 1.23, r)) * smoothstep(0.49, 0.963, r)
          * smoothstep(0.12, 0.85, y) * (1 - smoothstep(0.82, 1, Math.abs(2 * x * radiusX / width)));
        const dx = (2 * x * radiusX / width - recess[0]) / recess[2];
        const dy = (1 - 2 * (centerY - y * radiusY) / height - recess[1]) / recess[3];
        const cover = 0.092 + 0.908 * smoothstep(0.53, 1.44, Math.sqrt(dx * dx + dy * dy));
        const limb = Math.exp(-Math.abs(r - 1) * 51);
        const light = cover * fade * (0.54 + 0.58 * limb + Math.exp(-x * x * 14) * (0.3 + 0.9 * limb));
        const alpha = points[i + 4] * light * (1 - 0.78 * focus) * 1.4;
        if (alpha < 0.025) continue;
        const size = scale * (points[i + 3] * (1 + z * 0.27) + 1.1 * focus + 0.72) * 1.28;
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(points[i + 5] > 0.5 ? violet : silver,
          width / 2 + x * radiusX - size / 2, centerY - y * radiusY - size / 2, size, size);
      }
    },
    dispose() {},
  };
}
