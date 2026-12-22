import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { gsap } from '../../motion/gsap'
import { ScrollTrigger } from '../../motion/gsap'
import { useMotionProfile } from '../../motion/MotionProvider'
import { ModelFallback } from './ModelFallback'
import { Maximize2, Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react'

/**
 * ILLUSTRATIVE demonstration model: an original, procedurally generated gearbox assembly.
 * It is not a SAN-designed product. Gear ratios/phase are computed so the teeth visibly mesh.
 */

interface PartInfo { id: string; name: string; text: string }
export const PARTS: PartInfo[] = [
  { id: 'input', name: 'Input shaft & pinion', text: 'Drives the train. A small pinion meshes with the large compound gear to reduce speed and raise torque.' },
  { id: 'compound', name: 'Compound idler gear', text: 'Two gears on one shaft: a large gear receives from the input, a small one passes motion to the output stage.' },
  { id: 'output', name: 'Output gear & shaft', text: 'Final stage. Its tooth count sets the overall ratio; the shaft carries the load to the machine.' },
  { id: 'bearings', name: 'Bearing set', text: 'Support each shaft in the side plates so the gears rotate with low friction and stay aligned.' },
  { id: 'cover', name: 'Housing cover', text: 'Closes the casing, keeps lubricant in and contamination out. Ribs add stiffness.' },
  { id: 'base', name: 'Base casing', text: 'Carries the assembly and the oil sump. In real programmes this is a cast or fabricated part.' },
  { id: 'plates', name: 'Side plates', text: 'Locate the bearings and tie the casing together. Bolted, so the stack can be serviced.' },
]

const M = 0.08 // gear module
function gearGeometry(teeth: number, depth: number, bore: number) {
  const r = (teeth * M) / 2
  const ro = r + M, rr = r - 1.25 * M
  const s = new THREE.Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const pts: [number, number][] = [
      [rr, a - step * 0.34], [ro, a - step * 0.15], [ro, a + step * 0.15], [rr, a + step * 0.34],
    ]
    pts.forEach(([rad, ang], k) => {
      const x = Math.cos(ang) * rad, y = Math.sin(ang) * rad
      if (i === 0 && k === 0) s.moveTo(x, y)
      else s.lineTo(x, y)
    })
  }
  s.closePath()
  const hole = new THREE.Path()
  hole.absarc(0, 0, bore, 0, Math.PI * 2, true)
  s.holes.push(hole)
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 6 })
  g.translate(0, 0, -depth / 2)
  return g
}

type Mat = THREE.MeshStandardMaterial
interface Built {
  group: THREE.Group
  parts: Record<string, { g: THREE.Group; ex: THREE.Vector3; mats: Mat[]; lines: THREE.LineBasicMaterial[]; anchor: THREE.Vector3 }>
  spin: { A: THREE.Object3D; B: THREE.Object3D[]; C: THREE.Object3D; NA: number; NB1: number; NB2: number; NC: number }
}

function build(): Built {
  const group = new THREE.Group()
  const parts: Built['parts'] = {}
  const edgeCol = 0x00d4ff

  const mk = (id: string, ex: THREE.Vector3, anchor: THREE.Vector3) => {
    const g = new THREE.Group()
    group.add(g)
    parts[id] = { g, ex, mats: [], lines: [], anchor }
    return parts[id]
  }
  const addMesh = (id: string, geo: THREE.BufferGeometry, color: number, opts: { metal?: number; rough?: number; parent?: THREE.Object3D } = {}) => {
    const mat = new THREE.MeshStandardMaterial({ color, metalness: opts.metal ?? 0.55, roughness: opts.rough ?? 0.4, transparent: true, side: THREE.DoubleSide })
    const mesh = new THREE.Mesh(geo, mat)
    const lm = new THREE.LineBasicMaterial({ color: edgeCol, transparent: true, opacity: 0 })
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), lm)
    mesh.add(edges)
    ;(opts.parent ?? parts[id].g).add(mesh)
    parts[id].mats.push(mat)
    parts[id].lines.push(lm)
    return mesh
  }

  const Ax = -1.68, Cx = 1.6
  const NA = 14, NB1 = 28, NB2 = 15, NC = 25
  const zA = 0.38, zB = -0.38 // two gear planes

  // --- input shaft + pinion
  mk('input', new THREE.Vector3(0, 0.9, 1.6), new THREE.Vector3(Ax, 0.75, 1.1))
  const aRot = new THREE.Group(); aRot.position.set(Ax, 0, 0); parts.input.g.add(aRot)
  addMesh('input', new THREE.CylinderGeometry(0.2, 0.2, 2.9, 24).rotateX(Math.PI / 2), 0x9db8d8, { parent: aRot })
  const gA = addMesh('input', gearGeometry(NA, 0.5, 0.2), 0xff961b, { parent: aRot }); gA.position.z = zA

  // --- compound idler
  mk('compound', new THREE.Vector3(0, -0.3, -0.2), new THREE.Vector3(0, 1.2, zA))
  const bRot = new THREE.Group(); parts.compound.g.add(bRot)
  addMesh('compound', new THREE.CylinderGeometry(0.22, 0.22, 2.4, 24).rotateX(Math.PI / 2), 0x9db8d8, { parent: bRot })
  const gB1 = addMesh('compound', gearGeometry(NB1, 0.5, 0.22), 0x168bff, { parent: bRot }); gB1.position.z = zA
  const gB2 = addMesh('compound', gearGeometry(NB2, 0.5, 0.22), 0x4aa8ff, { parent: bRot }); gB2.position.z = zB

  // --- output
  mk('output', new THREE.Vector3(0, 0.9, -1.7), new THREE.Vector3(Cx, 1.0, zB))
  const cRot = new THREE.Group(); cRot.position.set(Cx, 0, 0); parts.output.g.add(cRot)
  addMesh('output', new THREE.CylinderGeometry(0.24, 0.24, 3.4, 24).rotateX(Math.PI / 2), 0x9db8d8, { parent: cRot })
  const gC = addMesh('output', gearGeometry(NC, 0.5, 0.24), 0x00a6d6, { parent: cRot }); gC.position.z = zB

  // --- bearings (rings at both plates for each shaft)
  mk('bearings', new THREE.Vector3(0, -0.9, 0), new THREE.Vector3(0, -0.05, 1.12))
  for (const [x, rad] of [[Ax, 0.2], [0, 0.22], [Cx, 0.24]] as const) {
    for (const z of [1.0, -1.0]) {
      const ring = addMesh('bearings', new THREE.TorusGeometry(rad + 0.11, 0.09, 14, 28), 0xdbe7f4, { metal: 0.9, rough: 0.25 })
      ring.position.set(x, 0, z)
    }
  }

  // --- side plates
  mk('plates', new THREE.Vector3(0, 0, 3.2), new THREE.Vector3(2.9, 1.3, 1.2))
  for (const z of [1.18, -1.18]) {
    const p = addMesh('plates', new RoundedBoxGeometry(6.6, 3.4, 0.14, 3, 0.06), 0x1c3a63, { metal: 0.3, rough: 0.6 })
    p.position.set(0, 0, z)
    p.material.opacity = 1
    for (const [bx, by] of [[-3, 1.45], [3, 1.45], [-3, -1.45], [3, -1.45]]) {
      const bolt = addMesh('plates', new THREE.CylinderGeometry(0.1, 0.1, 0.24, 6).rotateX(Math.PI / 2), 0xdbe7f4, { metal: 0.9 })
      bolt.position.set(bx, by, z)
    }
  }
  // the side plate in front hides the gears from the default angle → keep it dark-translucent via base opacity
  parts.plates.mats.forEach((m) => { m.opacity = 0.34 })

  // --- cover & base
  mk('cover', new THREE.Vector3(0, 2.6, 0), new THREE.Vector3(-1.2, 1.75, 0))
  const cov = addMesh('cover', new RoundedBoxGeometry(6.2, 0.46, 2.1, 3, 0.12), 0x24507f, { metal: 0.35, rough: 0.5 })
  cov.position.set(0, 1.78, 0)
  for (let i = -2; i <= 2; i++) {
    const rib = addMesh('cover', new THREE.BoxGeometry(0.1, 0.22, 1.7), 0x24507f, { metal: 0.35 })
    rib.position.set(i * 1.1, 2.1, 0)
  }
  mk('base', new THREE.Vector3(0, -2.4, 0), new THREE.Vector3(1.4, -1.8, 0))
  const bas = addMesh('base', new RoundedBoxGeometry(6.2, 0.56, 2.1, 3, 0.12), 0x1b3e6b, { metal: 0.35, rough: 0.55 })
  bas.position.set(0, -1.82, 0)
  for (const x of [-2.6, 2.6]) {
    const foot = addMesh('base', new RoundedBoxGeometry(0.7, 0.3, 2.5, 2, 0.06), 0x1b3e6b)
    foot.position.set(x, -2.2, 0)
  }

  parts.compound.g.position.set(0, 0, 0)
  return { group, parts, spin: { A: aRot, B: [bRot], C: cRot, NA, NB1, NB2, NC } }
}

interface Api {
  explode: (v: boolean) => void
  wire: (v: boolean) => void
  reset: () => void
  zoom: (f: number) => void
  select: (id: string | null) => void
  setPlaying: (v: boolean) => void
  setScroll: (p: number) => void
}

export default function EngineeringModel() {
  const wrap = useRef<HTMLDivElement>(null)
  const canvasHost = useRef<HTMLDivElement>(null)
  const labelRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const api = useRef<Api | null>(null)
  const { profile } = useMotionProfile()
  const [failed, setFailed] = useState(false)
  const [exploded, setExploded] = useState(false)
  const [wire, setWire] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [active, setActive] = useState<string | null>(null)
  const [mode, setMode] = useState<'Explore' | 'Assemble' | 'Explode' | 'Wireframe'>('Explore')

  useEffect(() => {
    const host = canvasHost.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      const probe = document.createElement('canvas')
      if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('no webgl')
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      return
    }
    const dprCap = profile === 'full' ? 1.75 : 1.25
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap))
    renderer.setClearAlpha(0)
    host.appendChild(renderer.domElement)
    renderer.domElement.className = 'block h-full w-full touch-pan-y outline-none'
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D gearbox demonstration model. Drag to rotate, scroll or use the controls to zoom.')

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    const HOME = new THREE.Vector3(7.2, 4.2, 9.2)
    camera.position.copy(HOME)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enablePan = false
    controls.minDistance = 7
    controls.maxDistance = 22
    controls.maxPolarAngle = Math.PI * 0.52
    controls.enableZoom = false // page scroll must stay native; zoom via buttons / pinch
    renderer.domElement.style.touchAction = 'pan-y' // vertical swipes keep scrolling the page
    controls.target.set(0, 0, 0)

    scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x0a1a33, 1.15))
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(6, 9, 6); scene.add(key)
    const rim = new THREE.DirectionalLight(0x00d4ff, 1.4); rim.position.set(-8, 3, -6); scene.add(rim)
    const warm = new THREE.PointLight(0xff961b, 14, 16); warm.position.set(-3, 1, 5); scene.add(warm)

    const grid = new THREE.GridHelper(26, 26, 0x00d4ff, 0x16396b)
    grid.position.y = -2.9
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as THREE.Material).opacity = 0.5
    scene.add(grid)

    const built = build()
    scene.add(built.group)

    const state = { ex: 0, wire: 0, playing: true, spin: 0, scroll: 0, auto: 0, hover: null as string | null, sel: null as string | null }
    const tmp = new THREE.Vector3()
    const ids = Object.keys(built.parts)

    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const apply = () => {
      const { spin } = built
      const a = state.spin
      spin.A.rotation.z = a
      const bRot = Math.PI - Math.PI / spin.NB1 - (spin.NA / spin.NB1) * a
      spin.B.forEach((b) => (b.rotation.z = bRot))
      // output gear: phase against the small compound gear (same shaft rotation)
      spin.C.rotation.z = Math.PI - Math.PI / spin.NC - (spin.NB2 / spin.NC) * bRot
      // second compound gear sits on the same shaft, so keep its own tooth phase relative to the shaft angle
      ids.forEach((id) => {
        const p = built.parts[id]
        p.g.position.copy(p.ex).multiplyScalar(state.ex)
        const dim = state.sel && state.sel !== id ? 0.35 : 1
        p.mats.forEach((m, i) => {
          const base = id === 'plates' ? 0.34 : id === 'cover' || id === 'base' ? 0.9 : 1
          m.opacity = base * (1 - 0.88 * state.wire) * (state.sel && state.sel !== id ? 0.4 : 1) * (id === 'plates' ? 1 : 1)
          const hot = state.hover === id || state.sel === id
          m.emissive.setHex(hot ? 0xff961b : 0x000000)
          m.emissiveIntensity = hot ? 0.45 : 0
          m.depthWrite = state.wire < 0.5
          void i; void dim
        })
        p.lines.forEach((l) => { l.opacity = state.wire * (state.sel && state.sel !== id ? 0.35 : 0.95) })
      })
    }

    // hover picking
    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const pick = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      ray.setFromCamera(ndc, camera)
      const hits = ray.intersectObject(built.group, true).filter((h) => (h.object as THREE.Mesh).isMesh)
      let found: string | null = null
      for (const h of hits) {
        let o: THREE.Object3D | null = h.object
        while (o) { const k = ids.find((id) => built.parts[id].g === o); if (k) { found = k; break } o = o.parent }
        if (found) break
      }
      state.hover = found
      renderer.domElement.style.cursor = found ? 'pointer' : 'grab'
    }
    const click = () => { if (state.hover) { state.sel = state.sel === state.hover ? null : state.hover; setActive(state.sel) } }
    renderer.domElement.addEventListener('pointermove', pick)
    renderer.domElement.addEventListener('click', click)

    let raf = 0, visible = false, last = performance.now()
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (state.playing) { state.spin += dt * 1.1; state.auto += dt * 0.12 }
      built.group.rotation.y = state.auto + state.scroll * Math.PI * 0.75
      apply()
      controls.update()
      // project hotspots
      const rect = host.getBoundingClientRect()
      ids.forEach((id) => {
        const el = labelRefs.current[id]
        if (!el) return
        tmp.copy(built.parts[id].anchor).add(built.parts[id].g.position)
        built.group.localToWorld(tmp)
        tmp.project(camera)
        const x = (tmp.x * 0.5 + 0.5) * rect.width, y = (-tmp.y * 0.5 + 0.5) * rect.height
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
        el.style.opacity = tmp.z < 1 ? '1' : '0'
      })
      renderer.render(scene, camera)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
      else if (!visible && raf) { cancelAnimationFrame(raf); raf = 0 }
    }, { rootMargin: '120px' })
    io.observe(host)

    const tw = { ex: null as gsap.core.Tween | null, wire: null as gsap.core.Tween | null }
    api.current = {
      explode: (v) => { tw.ex?.kill(); tw.ex = gsap.to(state, { ex: v ? 1 : 0, duration: 1.4, ease: 'power3.inOut' }) },
      wire: (v) => { tw.wire?.kill(); tw.wire = gsap.to(state, { wire: v ? 1 : 0, duration: 0.9, ease: 'power2.inOut' }) },
      reset: () => {
        state.sel = null; state.hover = null
        gsap.to(state, { ex: 0, wire: 0, auto: 0, duration: 1 })
        gsap.to(camera.position, { x: HOME.x, y: HOME.y, z: HOME.z, duration: 1.1, ease: 'power3.inOut' })
        controls.target.set(0, 0, 0)
        state.playing = true
      },
      zoom: (f) => {
        const d = camera.position.clone().sub(controls.target)
        const len = THREE.MathUtils.clamp(d.length() * f, controls.minDistance, controls.maxDistance)
        gsap.to(camera.position, { ...controls.target.clone().add(d.setLength(len)), duration: 0.5, ease: 'power2.out' })
      },
      select: (id) => { state.sel = id },
      setPlaying: (v) => { state.playing = v },
      setScroll: (p) => { state.scroll = p },
    }

    // scroll-linked camera/model movement
    const st = ScrollTrigger.create({ trigger: host, start: 'top bottom', end: 'bottom top', onUpdate: (s) => state.scroll = s.progress })

    // hidden test hook for QA screenshots
    ;(host as HTMLElement & { __model?: unknown }).__model = { state }

    return () => {
      st.kill()
      tw.ex?.kill(); tw.wire?.kill()
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      renderer.domElement.removeEventListener('pointermove', pick)
      renderer.domElement.removeEventListener('click', click)
      controls.dispose()
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.geometry) m.geometry.dispose()
        const mat = (m as { material?: THREE.Material | THREE.Material[] }).material
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
      api.current = null
    }
  }, [profile])

  const doExplode = useCallback((v: boolean) => { api.current?.explode(v); setExploded(v); setMode(v ? 'Explode' : 'Assemble') }, [])
  const doWire = useCallback(() => { const v = !wire; api.current?.wire(v); setWire(v); setMode(v ? 'Wireframe' : 'Explore') }, [wire])
  const doPlay = useCallback(() => { const v = !playing; api.current?.setPlaying(v); setPlaying(v) }, [playing])
  const doReset = useCallback(() => { api.current?.reset(); setExploded(false); setWire(false); setPlaying(true); setActive(null); setMode('Explore') }, [])
  const choose = (id: string | null) => { api.current?.select(id); setActive(id) }
  const full = () => { const el = wrap.current; if (!el) return; if (document.fullscreenElement) void document.exitFullscreen(); else void el.requestFullscreen?.() }
  const info = PARTS.find((p) => p.id === active)

  if (failed) return <ModelFallback reason="Your browser could not start WebGL, so the interactive model is shown as a still image." />

  const btn = 'inline-flex items-center gap-2 border px-3.5 py-2 text-[12.5px] font-bold uppercase tracking-[.08em] transition-colors focus-visible:outline-2 focus-visible:outline-cyan'
  const on = 'border-cyan bg-cyan/15 text-cyan'
  const off = 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'

  return (
    <div ref={wrap} className="relative overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#0f2d57_0%,#06152b_70%)] text-white">
      <div ref={canvasHost} className="relative h-[460px] w-full sm:h-[560px] lg:h-[640px]">
        {PARTS.map((p) => (
          <button
            key={p.id}
            ref={(el) => { labelRefs.current[p.id] = el }}
            type="button"
            onClick={() => choose(active === p.id ? null : p.id)}
            className="group absolute left-0 top-0 z-10 -ml-2 -mt-2 flex items-center gap-2 text-left will-change-transform"
            aria-pressed={active === p.id}
            aria-label={`Highlight ${p.name}`}
          >
            <span className={`relative grid h-5 w-5 place-items-center rounded-full border ${active === p.id ? 'border-amber bg-amber' : 'border-cyan bg-navy'}`}>
              <i className="absolute inset-0 animate-ping rounded-full bg-cyan/40" />
              <i className="text-[8px] font-bold not-italic leading-none text-white">{PARTS.indexOf(p) + 1}</i>
            </span>
            <span className={`mono-label whitespace-nowrap border-l bg-midnight/85 px-2 py-0.5 text-[10px] transition-opacity ${active === p.id ? 'border-amber text-amber opacity-100' : 'border-cyan/50 text-cyan/90 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>{p.name}</span>
          </button>
        ))}
        <div className="pointer-events-none absolute left-4 top-4 z-10 mono-label text-[10px] text-cyan/80">Illustrative model · not a SAN product</div>
        <div className="pointer-events-none absolute right-4 top-4 z-10 mono-label text-[10px] text-white/60">Mode: {mode}</div>
      </div>

      {info && (
        <div role="status" className="absolute bottom-[92px] left-4 right-4 z-20 max-w-md border border-amber/50 bg-navy/90 p-4 backdrop-blur sm:left-6">
          <p className="mono-label text-amber">Component · {String(PARTS.indexOf(info) + 1).padStart(2, '0')}</p>
          <p className="mt-1 font-display text-lg font-bold">{info.name}</p>
          <p className="mt-1 text-sm text-white/75">{info.text}</p>
        </div>
      )}

      <div className="relative z-20 flex flex-wrap items-center gap-2 border-t border-white/12 bg-midnight/70 px-4 py-3 backdrop-blur sm:px-6" role="toolbar" aria-label="3D model controls">
        <button type="button" className={`${btn} ${mode === 'Explore' ? on : off}`} onClick={() => { doExplode(false); setWire(false); api.current?.wire(false); api.current?.setPlaying(true); setPlaying(true); setMode('Explore') }}>Explore</button>
        <button type="button" className={`${btn} ${!exploded && mode === 'Assemble' ? on : off}`} onClick={() => doExplode(false)}>Assemble</button>
        <button type="button" className={`${btn} ${exploded ? on : off}`} onClick={() => doExplode(true)}>Explode</button>
        <button type="button" className={`${btn} ${wire ? on : off}`} aria-pressed={wire} onClick={doWire}>Wireframe</button>
        <button type="button" className={`${btn} ${off}`} onClick={doReset}><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Reset</button>
        <span className="mx-1 hidden h-6 w-px bg-white/15 sm:block" />
        <button type="button" className={`${btn} ${off}`} onClick={doPlay} aria-label={playing ? 'Pause animation' : 'Play animation'}>{playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{playing ? 'Pause' : 'Play'}</button>
        <button type="button" className={`${btn} ${off}`} onClick={() => api.current?.zoom(0.8)} aria-label="Zoom in"><Plus className="h-3.5 w-3.5" /></button>
        <button type="button" className={`${btn} ${off}`} onClick={() => api.current?.zoom(1.25)} aria-label="Zoom out"><Minus className="h-3.5 w-3.5" /></button>
        <button type="button" className={`${btn} ${off}`} onClick={full} aria-label="Toggle fullscreen"><Maximize2 className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  )
}
