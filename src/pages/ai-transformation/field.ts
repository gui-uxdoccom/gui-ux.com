// The living form: one field of particles that reshapes per chapter.
// Each shape is sampled from a small 2D drawing (or a 3D cloud for the hero),
// and the vertex shader blends between neighbouring shapes.
import * as THREE from 'three'

const SHAPES = 6
const MASK_W = 480
const MASK_H = 320
const WORLD = 3.2 / MASK_W // world units per mask pixel

type Sample = { pos: Float32Array; hot: Float32Array }

function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

function fromMask(count: number, draw: (c: CanvasRenderingContext2D) => void, seed: number): Sample {
  const canvas = document.createElement('canvas')
  canvas.width = MASK_W
  canvas.height = MASK_H
  const c = canvas.getContext('2d', { willReadFrequently: true })!
  c.fillStyle = '#fff'
  c.strokeStyle = '#fff'
  draw(c)
  const data = c.getImageData(0, 0, MASK_W, MASK_H).data
  const filled: number[] = []
  for (let i = 0; i < MASK_W * MASK_H; i++) if (data[i * 4 + 3] > 128) filled.push(i)
  const r = rand(seed)
  const pos = new Float32Array(count * 3)
  const hot = new Float32Array(count)
  for (let n = 0; n < count; n++) {
    const i = filled[Math.floor(r() * filled.length)]
    const x = (i % MASK_W) + r() - 0.5
    const y = Math.floor(i / MASK_W) + r() - 0.5
    pos[n * 3] = (x - MASK_W / 2) * WORLD
    pos[n * 3 + 1] = (MASK_H / 2 - y) * WORLD
    pos[n * 3 + 2] = (r() - 0.5) * 0.14
    hot[n] = data[i * 4] > 200 && data[i * 4 + 1] < 90 ? 1 : 0
  }
  return { pos, hot }
}

const HOT = '#f00'
const DIM = '#fff'

// 0. hero: a loose rotating cloud, raw material
function cloud(count: number): Sample {
  const r = rand(7)
  const pos = new Float32Array(count * 3)
  const hot = new Float32Array(count)
  for (let n = 0; n < count; n++) {
    const u = r() * 2 - 1
    const t = r() * Math.PI * 2
    const far = r() < 0.16
    const rad = far ? 1.3 + r() * 1.1 : 1.05 * (0.82 + 0.22 * Math.sin(t * 3 + u * 5))
    const s = Math.sqrt(1 - u * u)
    pos[n * 3] = rad * s * Math.cos(t)
    pos[n * 3 + 1] = rad * u
    pos[n * 3 + 2] = rad * s * Math.sin(t)
    hot[n] = r() < 0.14 ? 1 : 0
  }
  return { pos, hot }
}

// 1. the chat assistant: a speech bubble holding 20 people, 16 of them lit (80%)
function bubble(c: CanvasRenderingContext2D) {
  c.lineWidth = 7
  c.beginPath()
  c.roundRect(40, 14, 400, 236, 44)
  c.stroke()
  c.beginPath()
  c.moveTo(96, 248)
  c.lineTo(78, 306)
  c.lineTo(150, 248)
  c.closePath()
  c.fill()
  let k = 0
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 5; col++) {
      c.fillStyle = k < 16 ? HOT : DIM
      c.beginPath()
      c.arc(100 + col * 70, 57 + row * 50, k < 16 ? 17 : 13, 0, Math.PI * 2)
      c.fill()
      k++
    }
}

// 2. the portfolio check: 60 sites, a handful flagged
const FLAGGED = [4, 13, 22, 27, 38, 46, 55]
function grid(c: CanvasRenderingContext2D) {
  for (let i = 0; i < 60; i++) {
    const flagged = FLAGGED.includes(i)
    c.fillStyle = flagged ? HOT : DIM
    c.beginPath()
    c.arc(42 + (i % 10) * 44, 50 + Math.floor(i / 10) * 44, flagged ? 15 : 10, 0, Math.PI * 2)
    c.fill()
  }
}

// 3. a team in one tool: three people feed one document, and it ends in an approval
function team(c: CanvasRenderingContext2D) {
  c.translate(-7, 0) // centre the drawing so both sides clear a narrow screen equally
  const rows = [66, 160, 254]
  c.lineWidth = 4
  rows.forEach((y) => {
    c.beginPath()
    c.moveTo(92, y)
    c.lineTo(168, 160 + (y - 160) * 0.45)
    c.stroke()
  })
  c.fillStyle = HOT
  rows.forEach((y) => {
    c.beginPath()
    c.arc(52, y - 14, 15, 0, Math.PI * 2)
    c.fill()
    c.beginPath()
    c.ellipse(52, y + 30, 27, 24, 0, Math.PI, 0)
    c.fill()
  })
  c.lineWidth = 6
  c.beginPath()
  c.roundRect(170, 28, 176, 264, 14)
  c.stroke()
  c.fillStyle = DIM
  ;[118, 92, 124, 104, 70, 120, 96, 110].forEach((w, i) => c.fillRect(196, 58 + i * 28, w, 9))
  c.strokeStyle = HOT
  c.lineWidth = 9
  c.beginPath()
  c.arc(418, 160, 48, 0, Math.PI * 2)
  c.stroke()
  c.lineWidth = 12
  c.lineCap = 'round'
  c.lineJoin = 'round'
  c.beginPath()
  c.moveTo(396, 162)
  c.lineTo(412, 180)
  c.lineTo(442, 142)
  c.stroke()
}

// 4. lessons: three strands stitched into one knot, the only shape that is fully 3D and turns with the scroll
function knot(count: number): Sample {
  const r = rand(53)
  const pos = new Float32Array(count * 3)
  const hot = new Float32Array(count)
  for (let n = 0; n < count; n++) {
    const t = r() * Math.PI * 2
    const around = r() * Math.PI * 2
    const tube = 0.15 * Math.sqrt(r())
    const ring = 0.4 * (2 + Math.cos(3 * t)) + tube * Math.cos(around)
    pos[n * 3] = ring * Math.cos(2 * t)
    pos[n * 3 + 1] = ring * Math.sin(2 * t)
    pos[n * 3 + 2] = 0.4 * Math.sin(3 * t) + tube * Math.sin(around)
    hot[n] = Math.floor((t / (Math.PI * 2)) * 6) % 2
  }
  return { pos, hot }
}

// 5. the close: a ring around the invitation
function ring(c: CanvasRenderingContext2D) {
  c.strokeStyle = HOT
  c.lineWidth = 14
  c.beginPath()
  c.arc(MASK_W / 2, MASK_H / 2, 138, 0, Math.PI * 2)
  c.stroke()
}

const vertex = /* glsl */ `
attribute vec3 p1;
attribute vec3 p2;
attribute vec3 p3;
attribute vec3 p4;
attribute vec4 hotA;
attribute vec3 p5;
attribute vec2 hotB;
attribute float seed;
uniform float uShape;
uniform float uTime;
uniform float uSpin;
uniform float uSize;
uniform float uMove;
uniform vec2 uPointer;
varying float vHot;
varying float vFade;

float w(float k) { return max(0.0, 1.0 - abs(uShape - k)); }

void main() {
  float w0 = w(0.0), w1 = w(1.0), w2 = w(2.0), w3 = w(3.0), w4 = w(4.0), w5 = w(5.0);
  // the knot turns with the scroll, and slowly by itself
  float kt = uSpin + uTime * 0.12 * uMove;
  vec3 turned = p4;
  turned.xz = mat2(cos(kt), -sin(kt), sin(kt), cos(kt)) * turned.xz;
  vec3 p = position * w0 + p1 * w1 + p2 * w2 + p3 * w3 + turned * w4 + p5 * w5;
  float hot = hotA.x * w0 + hotA.y * w1 + hotA.z * w2 + hotA.w * w3 + hotB.x * w4 + hotB.y * w5;

  // the cloud turns slowly; the turn fades out as a shape forms
  float turn = uTime * 0.14 * w0 * uMove;
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;

  // between two shapes the particles swirl
  float f = fract(uShape);
  float turb = 4.0 * f * (1.0 - f) * uMove;
  float a = seed * 6.2831 + uTime * 0.5;
  p += turb * (0.35 + seed) * 0.5 * vec3(cos(a * 1.7), sin(a * 1.3), sin(a) * 1.6);

  // a little life at rest
  p += uMove * 0.011 * vec3(sin(uTime * 0.9 + seed * 40.0), cos(uTime * 0.7 + seed * 31.0), sin(uTime * 0.5 + seed * 17.0));

  // particles step aside for the pointer
  vec2 d = p.xy - uPointer;
  float near = smoothstep(0.55, 0.0, length(d));
  p.xy += normalize(d + 0.0001) * 0.2 * near;
  p.z += 0.35 * near;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.55 + 0.7 * seed + 0.55 * hot) / -mv.z;
  vHot = hot;
  vFade = 1.0 - 0.45 * turb;
}
`

const fragment = /* glsl */ `
uniform vec3 uHot;
uniform vec3 uDim;
varying float vHot;
varying float vFade;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.18, d);
  vec3 col = mix(uDim, uHot, vHot);
  gl_FragColor = vec4(col, a * mix(0.55, 0.95, vHot) * vFade);
  #include <colorspace_fragment>
}
`

export type FieldView = {
  shape: number // 0..5, fractional while between two
  spin: number // radians, for the knot
  x: number
  y: number
  scale: number
  hot: [number, number, number] // sRGB, 0..1
}

export function createField(canvas: HTMLCanvasElement, count: number, still: boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new THREE.Scene()
  const FOV = 35
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 30)
  camera.position.z = 6

  const samples = [cloud(count), fromMask(count, bubble, 11), fromMask(count, grid, 37), fromMask(count, team, 23), knot(count), fromMask(count, ring, 41)]
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(samples[0].pos, 3))
  for (let k = 1; k < SHAPES; k++) geometry.setAttribute(`p${k}`, new THREE.BufferAttribute(samples[k].pos, 3))
  const hotA = new Float32Array(count * 4)
  const seed = new Float32Array(count)
  const r = rand(3)
  for (let n = 0; n < count; n++) {
    for (let k = 0; k < 4; k++) hotA[n * 4 + k] = samples[k].hot[n]
    seed[n] = r()
  }
  geometry.setAttribute('hotA', new THREE.BufferAttribute(hotA, 4))
  const hotB = new Float32Array(count * 2)
  for (let n = 0; n < count; n++) {
    hotB[n * 2] = samples[4].hot[n]
    hotB[n * 2 + 1] = samples[5].hot[n]
  }
  geometry.setAttribute('hotB', new THREE.BufferAttribute(hotB, 2))
  geometry.setAttribute('seed', new THREE.BufferAttribute(seed, 1))
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4)

  const uniforms = {
    uShape: { value: 0 },
    uTime: { value: 0 },
    uSpin: { value: 0 },
    uSize: { value: 1 },
    uMove: { value: still ? 0 : 1 },
    uPointer: { value: new THREE.Vector2(99, 99) },
    uHot: { value: new THREE.Color('#ff7a3d') },
    uDim: { value: new THREE.Color('#d9efe9') },
  }
  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NormalBlending,
  })
  const points = new THREE.Points(geometry, material)
  scene.add(points)

  let height = 1
  const resize = () => {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    height = h
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()

  // pointer, in the form's own space
  const pointer = new THREE.Vector2(99, 99)
  const tilt = new THREE.Vector2()
  const onMove = (e: PointerEvent) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1
    const ny = -((e.clientY / window.innerHeight) * 2 - 1)
    const halfH = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * camera.position.z
    pointer.set(nx * halfH * camera.aspect, ny * halfH)
    tilt.set(nx, ny)
  }
  if (!still) window.addEventListener('pointermove', onMove, { passive: true })

  const render = (view: FieldView, time: number) => {
    uniforms.uShape.value = view.shape
    uniforms.uTime.value = still ? 0 : time
    uniforms.uSpin.value = view.spin
    uniforms.uHot.value.setRGB(...view.hot, THREE.SRGBColorSpace)
    points.position.set(view.x, view.y, 0)
    points.scale.setScalar(view.scale)
    // the whole form leans a little towards the pointer, which is what reads as depth
    points.rotation.y += (tilt.x * 0.32 - points.rotation.y) * 0.06
    points.rotation.x += (-tilt.y * 0.2 - points.rotation.x) * 0.06
    uniforms.uPointer.value.set((pointer.x - view.x) / view.scale, (pointer.y - view.y) / view.scale)
    const dpr = renderer.getPixelRatio()
    uniforms.uSize.value = (0.021 * view.scale * height * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)))
    renderer.render(scene, camera)
  }

  return {
    render,
    resize,
    destroy() {
      window.removeEventListener('pointermove', onMove)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
