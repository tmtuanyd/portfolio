import { floodOf, openingTime, uncoverWords } from "./opening";

const SHEETS = 7;

/** Sheets of colour lying over each other like waves; the front one is the page below. */
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uSwell;
uniform vec2 uDrop;
uniform float uFlood[7];
uniform vec3 uBack;
uniform vec3 uFront;
out vec4 color;

const int SHEETS = 7;
const vec3 LIGHT[SHEETS] = vec3[](
  vec3(0.62, 0.80, 0.93), vec3(0.98, 0.86, 0.72), vec3(1.00, 0.74, 0.50), vec3(1.00, 0.55, 0.28),
  vec3(0.98, 0.36, 0.14), vec3(0.72, 0.17, 0.08), vec3(0.0));
const vec3 DEEP[SHEETS] = vec3[](
  vec3(0.36, 0.60, 0.84), vec3(0.96, 0.66, 0.46), vec3(0.98, 0.50, 0.24), vec3(0.93, 0.29, 0.09),
  vec3(0.70, 0.14, 0.05), vec3(0.24, 0.05, 0.05), vec3(0.0));

/** Height of a sheet's crest, in canvas heights from the lower edge. crestAt below says the same in TypeScript. */
float crest(float i, float x) {
  float t = uTime * (0.10 + i * 0.012);
  float wide = min(uSize.x / uSize.y, 1.8);
  float px = x * wide;
  float rise = smoothstep(0.1, 1.05, x);
  float y = 0.355 - i * 0.051 + rise * (0.25 - i * 0.027) * min(1.0, wide);
  y += (0.050 - i * 0.003) * sin(px * (2.1 + i * 0.17) + t * 3.1 + i * 1.35);
  y += 0.020 * sin(px * (4.3 - i * 0.21) - t * 2.3 + i * 2.1);
  float near = exp(-pow((x - uPointer.x) * wide * 2.6, 2.0));
  y += near * uSwell * (0.085 - i * 0.008) * sin(px * 7.0 - uTime * 2.6 + i * 0.7);
  // Rings from a touch; the small number keeps the middle round.
  float ring = sqrt(pow((x - uDrop.x) * wide, 2.0) + 0.02) - uDrop.y * 0.55;
  y += 0.045 * exp(-uDrop.y * 1.3) * smoothstep(0.0, 0.18, uDrop.y) * exp(-pow(ring * 3.4, 2.0)) * cos(ring * 10.0);
  float last = float(SHEETS - 1);
  if (i == last) y = 0.035 + 0.022 * sin(px * 2.4 + t * 2.6) + 0.03 * rise;
  float flood = uFlood[int(i)];
  y += smoothstep(0.0, 1.0, flood * 1.8 - (1.0 - x) * 0.8) * (0.95 - i * 0.13);
  y += flood * (1.0 - flood) * 0.16 * sin(px * 3.4 + uTime * 5.0 + i * 0.9);
  return y + uScroll * (0.03 + i * 0.03);
}

void main() {
  vec2 at = gl_FragCoord.xy / uSize;
  float pixel = 1.5 / uSize.y;
  vec3 paint = uBack;
  for (int n = 0; n < SHEETS; n++) {
    float i = float(n);
    float top = crest(i, at.x);
    float slope = (crest(i, at.x + 0.004) - top) / 0.004 * uSize.y / uSize.x;
    float depth = (top - at.y) / sqrt(1.0 + slope * slope);
    // The shadow each sheet throws on the one behind it.
    if (depth < 0.0) paint *= 1.0 - (n == 0 || n == SHEETS - 1 ? 0.10 : 0.24) * exp(depth * 26.0);
    vec3 sheet = mix(LIGHT[n], DEEP[n], smoothstep(0.0, 0.34, depth + slope * 0.10));
    if (n == SHEETS - 1) sheet = uFront;
    else sheet += 0.16 * exp(-depth * 90.0) * (0.6 + 0.4 * slope);
    paint = mix(paint, sheet, smoothstep(-pixel, pixel, depth));
  }
  // A little grain hides the steps in the long gradients.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color = vec4(paint + (grain - 0.5) * 0.012, 1.0);
}`;

const VERTEX = `#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("No shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "The shader did not compile");
  }
  return shader;
}

type Color = readonly [number, number, number];
type WavesOptions = {
  canvas: HTMLCanvasElement;
  isStill: boolean;
  /** Whether these waves take part in the opening. */
  opens: boolean;
  /** Behind all sheets, and the front sheet that runs into the next section. */
  back: Color;
  front: Color;
};

type State = {
  seconds: number;
  scroll: number;
  pointer: number;
  swell: number;
  /** Where the visitor touched the water last, and how many seconds ago. */
  drop: { x: number; age: number };
  flood: readonly number[];
};
const states = new WeakMap<Element, State>();

/** The crest of a sheet, except the front one, as the shader draws it. */
function crestAt(i: number, x: number, aspect: number, { seconds, scroll, pointer, swell, drop, flood }: State) {
  const t = seconds * (0.1 + i * 0.012);
  const wide = Math.min(aspect, 1.8);
  const px = x * wide;
  const s = Math.min(1, Math.max(0, (x - 0.1) / 0.95));
  const rise = s * s * (3 - 2 * s);
  const near = Math.exp(-Math.pow((x - pointer) * wide * 2.6, 2));
  const ring = Math.sqrt(Math.pow((x - drop.x) * wide, 2) + 0.02) - drop.age * 0.55;
  const begun = Math.min(1, drop.age / 0.18);
  const wash = Math.min(1, Math.max(0, flood[i] * 1.8 - (1 - x) * 0.8));
  return (
    0.355 - i * 0.051 + rise * (0.25 - i * 0.027) * Math.min(1, wide) +
    (0.05 - i * 0.003) * Math.sin(px * (2.1 + i * 0.17) + t * 3.1 + i * 1.35) +
    0.02 * Math.sin(px * (4.3 - i * 0.21) - t * 2.3 + i * 2.1) +
    near * swell * (0.085 - i * 0.008) * Math.sin(px * 7 - seconds * 2.6 + i * 0.7) +
    0.045 * Math.exp(-drop.age * 1.3) * begun * begun * (3 - 2 * begun) *
      Math.exp(-Math.pow(ring * 3.4, 2)) * Math.cos(ring * 10) +
    wash * wash * (3 - 2 * wash) * (0.95 - i * 0.13) +
    flood[i] * (1 - flood[i]) * 0.16 * Math.sin(px * 3.4 + seconds * 5 + i * 0.9) +
    scroll * (0.03 + i * 0.03)
  );
}

/** The crest of a sheet in the window, in CSS pixels, and its slope in radians; null while nothing is drawn. */
export function waveAt(canvas: Element, sheet: number, x: number) {
  const state = states.get(canvas);
  if (!state) return null;
  const box = canvas.getBoundingClientRect();
  const heightAt = (at: number) => crestAt(sheet, (at - box.left) / box.width, box.width / box.height, state);
  const reach = 40;
  const y = box.top + box.height * (1 - heightAt(x));
  const slope = Math.atan(((heightAt(x + reach) - heightAt(x - reach)) * box.height) / (reach * 2));
  return { y, slope };
}

/** Draws the waves and returns how to stop them; null when the browser cannot draw WebGL 2. */
export function createWaves({ canvas, isStill, opens, back, front }: WavesOptions): (() => void) | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) return null;
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  const place = (name: string) => gl.getUniformLocation(program, name);
  const size = place("uSize");
  const time = place("uTime");
  const scroll = place("uScroll");
  const pointer = place("uPointer");
  const swell = place("uSwell");
  const drop = place("uDrop");
  const flood = place("uFlood");
  gl.uniform3f(place("uBack"), ...back);
  gl.uniform3f(place("uFront"), ...front);

  const hand = { x: 0.7, wantedX: 0.7, swell: 0, wantedSwell: 0 };
  const onPointer = (event: PointerEvent) => {
    hand.wantedX = event.clientX / window.innerWidth;
    hand.wantedSwell = Math.min(1, hand.wantedSwell + Math.hypot(event.movementX, event.movementY) / 220);
  };

  const splash = { x: 0.5, age: 60 };
  const onPress = (event: PointerEvent) => {
    splash.x = event.clientX / window.innerWidth;
    splash.age = 0;
  };

  let frame = 0;
  let last = performance.now();
  let seconds = 6;
  let isDrawn = false;

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (!gl) return;
    const passed = Math.min(0.05, (now - last) / 1000);
    last = now;
    const gone = -canvas.getBoundingClientRect().top / Math.max(1, canvas.clientHeight);
    if (gone >= 1 || gone < -1.6 || document.hidden || (isStill && isDrawn)) return;
    if (!isStill) seconds += passed;
    hand.x += (hand.wantedX - hand.x) * Math.min(1, passed * 4);
    hand.swell += (hand.wantedSwell - hand.swell) * Math.min(1, passed * 3);
    hand.wantedSwell *= Math.exp(-passed * 1.1);
    splash.age += passed;
    const opening = opens ? openingTime(now) : null;
    const floods = Array.from({ length: SHEETS }, (_, i) => floodOf(i, opening));
    const scrolled = isStill ? 0 : Math.max(0, gone);
    states.set(canvas, { seconds, scroll: scrolled, pointer: hand.x, swell: hand.swell, drop: splash, flood: floods });
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, seconds);
    gl.uniform1f(scroll, scrolled);
    gl.uniform2f(pointer, hand.x, 0);
    gl.uniform1f(swell, hand.swell);
    gl.uniform2f(drop, splash.x, splash.age);
    gl.uniform1fv(flood, floods);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    isDrawn = true;
    if (opening !== null) uncoverWords(opening, (x) => waveAt(canvas, 0, x)?.y ?? 0);
  }

  const resize = new ResizeObserver(() => {
    // Soft shapes: very large windows do not need every pixel.
    const pixels = canvas.clientWidth * canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio, 2, Math.sqrt(4_500_000 / Math.max(1, pixels)));
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    isDrawn = false;
  });
  resize.observe(canvas);
  if (!isStill) {
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPress, { passive: true });
  }
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("pointerdown", onPress);
    states.delete(canvas);
  };
}
