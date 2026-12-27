// 把 Minecraft 皮膚檔（64 × 64）變成一堆小方塊的面，外層（耳機、瀏海、帽兜）做成凸出來的方塊。
type Vec = [number, number, number];
export type Part = "head" | "body";
export type Quad = { part: Part; corners: [Vec, Vec, Vec, Vec]; normal: Vec; px: number }; // px = 皮膚檔上的第幾格

// [部位, 大小 w h d, 中心, 內層在皮膚檔的位置, 外層的位置, 外層厚度]
const BOXES: [Part, Vec, Vec, [number, number], [number, number], number][] = [
  ["head", [8, 8, 8], [0, 4, 0], [0, 0], [32, 0], 0.9],
  ["body", [8, 12, 4], [0, -6, 0], [16, 16], [16, 32], 0.35],
  ["body", [4, 12, 4], [-6, -6, 0], [40, 16], [40, 32], 0.35],
  ["body", [4, 12, 4], [6, -6, 0], [32, 48], [48, 48], 0.35],
  ["body", [4, 12, 4], [-2, -18, 0], [0, 16], [0, 32], 0.35],
  ["body", [4, 12, 4], [2, -18, 0], [16, 48], [0, 48], 0.35],
];

export function buildFigure(solid: (px: number) => boolean): Quad[] {
  const out: Quad[] = [];
  for (const [part, [w, h, d], c, inner, outer, t] of BOXES) {
    // 每一面：在皮膚檔的位移、寬高、左上角、往右、往下、朝外
    const faces: [number, number, number, number, Vec, Vec, Vec, Vec][] = [
      [0, d, d, h, [-w / 2, h / 2, -d / 2], [0, 0, 1], [0, -1, 0], [-1, 0, 0]],
      [d, d, w, h, [-w / 2, h / 2, d / 2], [1, 0, 0], [0, -1, 0], [0, 0, 1]],
      [d + w, d, d, h, [w / 2, h / 2, d / 2], [0, 0, -1], [0, -1, 0], [1, 0, 0]],
      [2 * d + w, d, w, h, [w / 2, h / 2, -d / 2], [-1, 0, 0], [0, -1, 0], [0, 0, -1]],
      [d, 0, w, d, [-w / 2, h / 2, -d / 2], [1, 0, 0], [0, 0, 1], [0, 1, 0]],
      [d + w, 0, w, d, [-w / 2, -h / 2, -d / 2], [1, 0, 0], [0, 0, 1], [0, -1, 0]],
    ];
    faces.forEach(([fu, fv, fw, fh, o, r, dn, n], f) => {
      const at = (i: number, j: number, k: number): Vec =>
        [0, 1, 2].map((a) => c[a] + o[a] + r[a] * i + dn[a] * j + n[a] * k) as Vec;
      const neg = (v: Vec) => v.map((x) => -x) as Vec;
      for (let j = 0; j < fh; j++)
        for (let i = 0; i < fw; i++) {
          const base = (inner[1] + fv + j) * 64 + inner[0] + fu + i;
          out.push({ part, normal: n, px: base, corners: [at(i, j, 0), at(i + 1, j, 0), at(i + 1, j + 1, 0), at(i, j + 1, 0)] });

          const has = (a: number, b: number) =>
            a >= 0 && b >= 0 && a < fw && b < fh && solid((outer[1] + fv + b) * 64 + outer[0] + fu + a);
          if (!has(i, j)) continue;
          const px = (outer[1] + fv + j) * 64 + outer[0] + fu + i;
          // 前後面和頂面的邊緣多伸出去一點，轉角才接得起來
          const wide = f === 1 || f === 3 || f === 4;
          const x0 = i - (wide && i === 0 ? t : 0), x1 = i + 1 + (wide && i === fw - 1 ? t : 0);
          const add = (normal: Vec, corners: Quad["corners"]) => out.push({ part, normal, px, corners });
          add(n, [at(x0, j, t), at(x1, j, t), at(x1, j + 1, t), at(x0, j + 1, t)]);
          if (!has(i - 1, j)) add(neg(r), [at(x0, j, 0), at(x0, j, t), at(x0, j + 1, t), at(x0, j + 1, 0)]);
          if (!has(i + 1, j)) add(r, [at(x1, j, 0), at(x1, j, t), at(x1, j + 1, t), at(x1, j + 1, 0)]);
          if (!has(i, j - 1)) add(neg(dn), [at(x0, j, 0), at(x1, j, 0), at(x1, j, t), at(x0, j, t)]);
          if (!has(i, j + 1)) add(dn, [at(x0, j + 1, 0), at(x1, j + 1, 0), at(x1, j + 1, t), at(x0, j + 1, t)]);
        }
    });
  }
  return out;
}

const VERT = `
attribute vec3 pos; attribute vec3 col; attribute float head;
uniform vec4 turn; uniform vec4 view; varying vec3 v;
vec3 spin(vec3 p, float yaw, float pitch) {
  float c = cos(pitch), s = sin(pitch);
  p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  c = cos(yaw); s = sin(yaw);
  return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x);
}
void main() {
  vec3 p = head > 0.5 ? spin(pos, turn.x, turn.y) : pos;
  p = spin(p, turn.z, 0.0);
  p = spin(p, 0.0, turn.w);
  p.y -= view.x;
  float z = view.y - p.z;
  gl_Position = vec4(p.x * view.z, p.y * view.w, (z - view.y) * 0.02 * z, z);
  v = col;
}`;
const FRAG = `precision mediump float; varying vec3 v; void main() { gl_FragColor = vec4(v, 1.0); }`;

export type Pose = { headYaw: number; headPitch: number; bodyYaw: number; tilt: number };

export function createFigure(canvas: HTMLCanvasElement, skin: ImageData) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const original = new Uint8ClampedArray(skin.data);
  const data = new Uint8ClampedArray(original);
  const quads = buildFigure((px) => original[px * 4 + 3] > 0);
  const order = [0, 1, 2, 0, 2, 3];
  const count = quads.length * 6;

  const program = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  const buffer = (values: Float32Array) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
    return b;
  };
  const bind = (name: string, b: WebGLBuffer, size: number) => {
    const loc = gl.getAttribLocation(program, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  bind("pos", buffer(new Float32Array(quads.flatMap((q) => order.flatMap((k) => q.corners[k])))), 3);
  bind("head", buffer(new Float32Array(quads.flatMap((q) => order.map(() => (q.part === "head" ? 1 : 0))))), 1);
  const ids = buffer(new Float32Array(quads.flatMap((_, i) => {
    const id = i + 1;
    return order.flatMap(() => [(id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255]);
  })));
  const colors = gl.createBuffer()!;
  const paint = () => {
    const values = new Float32Array(count * 3);
    quads.forEach((q, i) => {
      const [nx, ny, nz] = q.normal;
      const shade = ny > 0 ? 1.04 : ny < 0 ? 0.6 : nz > 0 ? 1 : nz < 0 ? 0.86 : nx > 0 ? 0.8 : 0.88;
      const lift = ny > 0 ? 0.13 : nz > 0 ? 0.05 : nx ? 0.09 : 0.04; // 純黑也要看得出稜角
      const [r, g, b] = data.slice(q.px * 4, q.px * 4 + 3);
      const gain = Math.max(r, g, b) - Math.min(r, g, b) < 12 && r > 30 && r < 150 ? 1.7 : 1; // 耳機的深灰貼著黑髮會看不見
      for (let v = 0; v < 6; v++)
        for (let ch = 0; ch < 3; ch++) {
          const value = (data[q.px * 4 + ch] / 255) * gain;
          values[(i * 6 + v) * 3 + ch] = value * shade + lift * (1 - value) ** 6;
        }
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, colors);
    gl.bufferData(gl.ARRAY_BUFFER, values, gl.DYNAMIC_DRAW);
  };
  paint();

  const turn = gl.getUniformLocation(program, "turn");
  const view = gl.getUniformLocation(program, "view");
  let last: Pose = { headYaw: 0, headPitch: 0, bodyYaw: 0, tilt: 0 };
  // 畫面取景：中心高度、鏡頭距離、放大倍率（太窄的時候縮小，肩膀才不會被切掉）
  const frame = { y: -1.6, dist: 60, zoom: 5.1 };
  const render = (pose: Pose, source = colors) => {
    last = pose;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    bind("col", source, 3);
    gl.uniform4f(turn, pose.headYaw, pose.headPitch, pose.bodyYaw, pose.tilt);
    const aspect = canvas.width / canvas.height;
    const zoom = Math.min(frame.zoom, 6.1 * aspect);
    gl.uniform4f(view, frame.y, frame.dist, zoom / aspect, zoom);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  };

  return {
    frame,
    render,
    /** 畫面上某一點是哪一格；用顏色當編號畫一次再讀回來 */
    pick(x: number, y: number) {
      const target = gl.createFramebuffer(), tex = gl.createTexture(), depth = gl.createRenderbuffer();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, canvas.width, canvas.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
      render(last, ids);
      const p = new Uint8Array(4);
      gl.readPixels(Math.floor(x * canvas.width), Math.floor((1 - y) * canvas.height), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(target);
      gl.deleteTexture(tex);
      gl.deleteRenderbuffer(depth);
      render(last);
      const id = p[0] | (p[1] << 8) | (p[2] << 16);
      return id ? quads[id - 1].px : null;
    },
    set(px: number, [r, g, b]: Vec) {
      data.set([r, g, b, 255], px * 4);
      paint();
      render(last);
    },
    reset() {
      data.set(original);
      paint();
      render(last);
    },
  };
}
