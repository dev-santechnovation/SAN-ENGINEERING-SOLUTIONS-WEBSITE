import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

type Pt = [number, number]
interface Product {
  name: string
  /** Outline, holes and raised collar: one definition feeds both the 2D drawing and the 3D part. */
  outline: Pt[]
  holes: { x: number; y: number; r: number }[]
  depth: number
  boss?: { r: number; bore: number; h: number }
}

const ring = (n: number, radius: number, r: number, turn = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + turn
    return { x: Math.cos(a) * radius, y: Math.sin(a) * radius, r }
  })
const polar = (a: number, r: number): Pt => [Math.cos(a) * r, Math.sin(a) * r]

const TEETH = 14
const PRODUCTS: Product[] = [
  {
    name: 'Flange',
    outline: Array.from({ length: 72 }, (_, i) => polar((i / 72) * Math.PI * 2, 1)),
    holes: [{ x: 0, y: 0, r: 0.3 }, ...ring(8, 0.76, 0.1, Math.PI / 8)],
    depth: 0.24,
    boss: { r: 0.54, bore: 0.3, h: 0.34 },
  },
  {
    name: 'Spur gear',
    outline: Array.from({ length: TEETH }, (_, i) => {
      const a = (i / TEETH) * Math.PI * 2
      const s = (Math.PI * 2) / TEETH
      return [polar(a, 0.82), polar(a + s * 0.18, 1.02), polar(a + s * 0.46, 1.02), polar(a + s * 0.64, 0.82)]
    }).flat(),
    holes: [{ x: 0, y: 0, r: 0.2 }, ...ring(5, 0.53, 0.14, Math.PI / 2)],
    depth: 0.34,
    boss: { r: 0.33, bore: 0.2, h: 0.22 },
  },
  {
    name: 'Mounting plate',
    outline: [[-1, -0.55], [-0.82, -0.75], [0.82, -0.75], [1, -0.55], [1, 0.55], [0.82, 0.75], [-0.82, 0.75], [-1, 0.55]],
    holes: [{ x: 0, y: 0, r: 0.3 }, { x: -0.7, y: -0.46, r: 0.11 }, { x: 0.7, y: -0.46, r: 0.11 }, { x: -0.7, y: 0.46, r: 0.11 }, { x: 0.7, y: 0.46, r: 0.11 }],
    depth: 0.26,
    boss: { r: 0.46, bore: 0.3, h: 0.3 },
  },
]
const HOLD_MS = 5000

function Drawing({ product, still }: { product: Product; still: boolean }) {
  const line = (delay: number) => ({
    initial: still ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 1.2, delay, ease: 'easeInOut' as const },
  })
  const outline = `M${product.outline.map(([x, y]) => `${x} ${-y}`).join('L')}Z`
  const low = Math.max(...product.outline.map(([, y]) => -y))
  const wide = Math.max(...product.outline.map(([x]) => x))
  return (
    <svg viewBox="-1.3 -1.3 2.6 2.6" className="aspect-square w-full" fill="none" stroke="#7cc7ff" strokeWidth="0.016" aria-hidden="true">
      <motion.path d={outline} {...line(0)} />
      {product.holes.map((h, i) => <motion.circle key={i} cx={h.x} cy={-h.y} r={h.r} {...line(0.25 + i * 0.06)} />)}
      {product.boss && <motion.circle cx="0" cy="0" r={product.boss.r} {...line(0.2)} />}
      <motion.path d="M-1.2 0H1.2M0 -1.2V1.2" strokeDasharray="0.14 0.05 0.03 0.05" strokeWidth="0.008" initial={still ? false : { opacity: 0 }} animate={{ opacity: 0.8 }} transition={{ delay: 0.8 }} />
      <motion.path d={`M${-wide} ${low + 0.04}V1.26M${wide} ${low + 0.04}V1.26M${-wide} 1.2H${wide}`} strokeWidth="0.01" {...line(0.9)} />
    </svg>
  )
}

/** The same product as a solid that turns. */
function Solid({ product, still, spinning }: { product: Product; still: boolean; spinning: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const run = useRef(spinning)
  useEffect(() => { run.current = spinning }, [spinning])

  useEffect(() => {
    const box = host.current
    if (!box) return
    let done = false
    let clean = () => {}
    import('three').then((THREE) => {
      if (done) return
      let renderer: InstanceType<typeof THREE.WebGLRenderer>
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      } catch {
        return // no WebGL: the drawing on the left still tells the story
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(box.clientWidth, box.clientWidth)
      box.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20)
      camera.position.set(0, 0, 5)
      scene.add(new THREE.HemisphereLight(0xffffff, 0x1b4a7a, 1.8))
      const sun = new THREE.DirectionalLight(0xffffff, 2.4)
      sun.position.set(2, 3, 4)
      scene.add(sun)

      const metal = new THREE.MeshStandardMaterial({ color: 0x9fd0f5, metalness: 0.45, roughness: 0.35 })
      const edge = new THREE.LineBasicMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.7 })
      const geometries: { dispose: () => void }[] = []
      const part = new THREE.Group()
      const solid = (outline: Pt[], holes: Product['holes'], depth: number, z: number) => {
        const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)))
        holes.forEach((h) => shape.holes.push(new THREE.Path().absarc(h.x, h.y, h.r, 0, Math.PI * 2, true)))
        const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 40 })
        const lines = new THREE.EdgesGeometry(g, 30)
        geometries.push(g, lines)
        const mesh = new THREE.Mesh(g, metal)
        mesh.add(new THREE.LineSegments(lines, edge))
        mesh.position.z = z
        part.add(mesh)
      }
      const { depth, boss } = product
      solid(product.outline, product.holes, depth, -depth / 2)
      if (boss) {
        const circle = Array.from({ length: 72 }, (_, i) => polar((i / 72) * Math.PI * 2, boss.r))
        solid(circle, [{ x: 0, y: 0, r: boss.bore }], boss.h, depth / 2)
      }
      const tilt = new THREE.Group()
      tilt.rotation.x = -0.85
      tilt.add(part)
      scene.add(tilt)

      let raf = 0
      const start = performance.now()
      const frame = (now: number) => {
        const t = still ? 1 : Math.min((now - start) / 900, 1)
        tilt.scale.setScalar(0.4 + 0.6 * (1 - (1 - t) ** 3))
        if (run.current) part.rotation.z += 0.008
        renderer.render(scene, camera)
        raf = requestAnimationFrame(frame)
      }
      raf = requestAnimationFrame(frame)
      clean = () => {
        cancelAnimationFrame(raf)
        geometries.forEach((g) => g.dispose())
        metal.dispose()
        edge.dispose()
        renderer.dispose()
        renderer.forceContextLoss()
        renderer.domElement.remove()
      }
    })
    return () => { done = true; clean() }
  }, [product, still])

  return <div ref={host} role="img" aria-label={`${product.name} as a 3D model`} className="aspect-square w-full [&>canvas]:!h-full [&>canvas]:!w-full" />
}

/** 2D drawing → 3D model, one product after another. */
export function ConversionModels() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = !!useReducedMotion()
  const [i, setI] = useState(0)
  const product = PRODUCTS[i]
  const playing = inView && !reduce

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setI((k) => (k + 1) % PRODUCTS.length), HOLD_MS)
    return () => clearTimeout(t)
  }, [playing, i])

  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="flex w-full items-center justify-center gap-3">
        <div className="w-[42%] max-w-[240px]">{inView && <Drawing key={product.name} product={product} still={reduce} />}</div>
        <motion.span animate={playing ? { x: [0, 8, 0] } : { x: 0 }} transition={{ duration: 1.4, repeat: playing ? Infinity : 0 }} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber text-ink">
          <ArrowRight className="h-6 w-6" aria-hidden="true" />
        </motion.span>
        {/* mounted only while visible, so the animation costs nothing off screen */}
        <div className="aspect-square w-[42%] max-w-[240px]">{inView && <Solid product={product} still={reduce} spinning={playing} />}</div>
      </div>
      <div className="flex items-center gap-4">
        {PRODUCTS.map((p, k) => (
          <button key={p.name} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`text-sm font-bold transition-colors ${k === i ? 'text-cyan' : 'text-white/50 hover:text-white'}`}>
            {p.name}
          </button>
        ))}
      </div>
    </div>
  )
}
