// WebGL adaptation of https://ui.razeev.com/shader/dot-matrix-background
const vertex = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
uniform float time;
uniform bool light;
uniform vec4 pointer;
uniform vec2 tap;
uniform vec2 size;
out vec4 color;
void main() {
  vec2 uv = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size;
  vec2 aspect = vec2(size.x / size.y, 1.0);
  vec2 delta = (uv - pointer.xy) * aspect;
  vec2 hit = (uv - tap) * aspect;
  float hover = pointer.z * exp(-10.0 * dot(delta, delta));
  float impact = pointer.w * exp(-9.0 * dot(hit, hit));
  vec2 grid = 42.0 * ((uv - 0.5) * aspect + delta * 0.38 * hover + impact * round(hit * 12.0) * 0.06);
  vec2 cell = (floor(grid) + 0.5) / 42.0;
  float d = length(fract(grid) - 0.5);
  float wave = 0.5 + 0.5 * cos(24.0 * length(cell) + 3.0 * sin(cell.x * 4.0 - time) - time * 1.4);
  float value = clamp(wave * wave + hover + impact, 0.0, 1.0);
  vec3 base = light ? vec3(246,251,241) : vec3(6,12,9);
  vec3 mid = light ? vec3(211,230,207) : vec3(23,37,27);
  vec3 peak = light ? vec3(19,92,37) : vec3(191,255,80);
  color = vec4(mix(base, mix(mid, peak, 0.35 + 0.65 * value), 1.0 - smoothstep(0.29, 0.36, d)) / 255.0, 1.0);
}`;

export function animateMatrix(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const time = gl.getUniformLocation(program, "time");
  const light = gl.getUniformLocation(program, "light");
  const pointer = gl.getUniformLocation(program, "pointer");
  const tap = gl.getUniformLocation(program, "tap");
  gl.uniform2f(gl.getUniformLocation(program, "size"), canvas.width, canvas.height);

  const area = canvas.parentElement!;
  let x = 0.5, y = 0.5, hover = 0, strength = 0, impact = 0;
  function move(event: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    x = (event.clientX - bounds.left) / bounds.width;
    y = (event.clientY - bounds.top) / bounds.height;
    hover = 1;
  }
  function leave() { hover = 0; }
  function press(event: PointerEvent) {
    move(event);
    gl?.uniform2f(tap, x, y);
    impact = 1;
  }
  area.addEventListener("pointermove", move);
  area.addEventListener("pointerdown", press);
  area.addEventListener("pointerleave", leave);
  area.addEventListener("pointercancel", leave);

  let frame = 0;
  let last = 0;
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const elapsed = now - last;
    if (elapsed < 30) return;
    last = now;
    strength += (hover - strength) * (1 - Math.exp(-elapsed / 100));
    gl.uniform1f(time, now / 1000);
    gl.uniform1i(light, document.documentElement.classList.contains("dark") ? 0 : 1);
    gl.uniform4f(pointer, x, y, strength, impact);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    impact *= Math.exp(-elapsed / 300);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    area.removeEventListener("pointermove", move);
    area.removeEventListener("pointerdown", press);
    area.removeEventListener("pointerleave", leave);
    area.removeEventListener("pointercancel", leave);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(null);
    gl.deleteProgram(program);
  };
}
