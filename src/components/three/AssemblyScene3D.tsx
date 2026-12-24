import { useEffect, useRef, useState } from 'react'
import { RotateCw, Layers, Box } from 'lucide-react'
import { prefersReducedMotion } from '../motion'

interface Props {
  className?: string
}

/**
 * Interactive 3D exploded engineering gearbox / turbine assembly.
 * Users can drag to orbit 360°, scrub the explode slider, and toggle wireframe CAD mode.
 */
export function AssemblyScene3D({ className = '' }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [explode, setExplode] = useState(0.55)
  const [wireframe, setWireframe] = useState(false)
  const [autoSpin, setAutoSpin] = useState(true)
  const [ready, setReady] = useState(false)

  const explodeRef = useRef(explode)
  const wireRef = useRef(wireframe)
  const spinRef = useRef(autoSpin)
  useEffect(() => {
    explodeRef.current = explode
    wireRef.current = wireframe
    spinRef.current = autoSpin
  }, [explode, wireframe, autoSpin])

  useEffect(() => {
    const host = hostRef.current
    if (!host || typeof window === 'undefined') return

    let disposed = false
    let raf = 0
    const cleanupFns: Array<() => void> = []

    const init = async () => {
      try {
        const THREE = await import('three')
        if (disposed || !host) return

        const reduced = prefersReducedMotion()
        const width = host.clientWidth || 640
        const height = host.clientHeight || 480

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.2
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        renderer.domElement.style.cursor = 'grab'
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()

        // Procedural PMREM studio environment for photorealistic titanium & anodized reflections
        const pmrem = new THREE.PMREMGenerator(renderer)
        const envScene = new THREE.Scene()
        envScene.background = new THREE.Color(0x0a1c38)
        const p1 = new THREE.Mesh(
          new THREE.PlaneGeometry(14, 6),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.DoubleSide }),
        )
        p1.position.set(6, 7, 5)
        p1.lookAt(0, 0, 0)
        envScene.add(p1)
        const p2 = new THREE.Mesh(
          new THREE.PlaneGeometry(12, 7),
          new THREE.MeshBasicMaterial({ color: 0x0284c7, side: THREE.DoubleSide }),
        )
        p2.position.set(-7, 2, -4)
        p2.lookAt(0, 0, 0)
        envScene.add(p2)
        const envRT = pmrem.fromScene(envScene, 0.04)
        scene.environment = envRT.texture
        pmrem.dispose()

        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
        camera.position.set(4.8, 2.8, 7.6)
        camera.lookAt(0, 0, 0)

        scene.add(new THREE.AmbientLight(0xa5c8ff, 0.7))
        const d1 = new THREE.DirectionalLight(0xffffff, 2.6)
        d1.position.set(6, 8, 6)
        scene.add(d1)
        const d2 = new THREE.DirectionalLight(0x007ac3, 2.8)
        d2.position.set(-6, -3, -5)
        scene.add(d2)

        const root = new THREE.Group()
        scene.add(root)

        const layers: Array<{ group: InstanceType<typeof THREE.Group>; offsetZ: number; spin: number }> = []
        const solids: Array<InstanceType<typeof THREE.MeshStandardMaterial>> = []
        const wires: Array<InstanceType<typeof THREE.LineBasicMaterial>> = []

        const mkSolid = (color: number, metalness = 0.85, roughness = 0.25) => {
          const m = new THREE.MeshStandardMaterial({
            color,
            metalness,
            roughness,
            transparent: true,
            opacity: 0.94,
          })
          solids.push(m)
          return m
        }
        const mkEdges = (geo: InstanceType<typeof THREE.BufferGeometry>, parent: InstanceType<typeof THREE.Object3D>, col = 0x38bdf8) => {
          const lm = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.55 })
          wires.push(lm)
          parent.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo as never, 20), lm))
        }

        const makeRingGear = (teeth: number, outerR: number, innerR: number, holeR: number, depth: number) => {
          const s = new THREE.Shape()
          const step = (Math.PI * 2) / teeth
          for (let i = 0; i < teeth; i++) {
            const a0 = i * step
            const a1 = a0 + step * 0.24
            const a2 = a0 + step * 0.34
            const a3 = a0 + step * 0.62
            const a4 = a0 + step * 0.72
            if (i === 0) s.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR)
            else s.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR)
            s.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR)
            s.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR)
            s.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR)
            s.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR)
          }
          s.closePath()
          const hole = new THREE.Path()
          hole.absarc(0, 0, holeR, 0, Math.PI * 2, true)
          s.holes.push(hole)
          const g = new THREE.ExtrudeGeometry(s, {
            depth,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.02,
            bevelSegments: 2,
          })
          g.center()
          return g
        }

        // Layer 1: Rear Housing Flange
        const lRear = new THREE.Group()
        const housingGeo = new THREE.CylinderGeometry(2.05, 2.05, 0.42, 32)
        housingGeo.rotateX(Math.PI / 2)
        const housingMesh = new THREE.Mesh(housingGeo, mkSolid(0x173e75))
        mkEdges(housingGeo, housingMesh)
        lRear.add(housingMesh)
        // Bolt ring on flange
        const boltGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.56, 6)
        boltGeo.rotateX(Math.PI / 2)
        const boltMat = mkSolid(0xcbd5e1, 0.95, 0.18)
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2
          const b = new THREE.Mesh(boltGeo, boltMat)
          b.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0.05)
          lRear.add(b)
        }
        root.add(lRear)
        layers.push({ group: lRear, offsetZ: -2.2, spin: 0 })

        // Layer 2: Stator Bearing Cage
        const lStator = new THREE.Group()
        const statorGeo = new THREE.TorusGeometry(1.48, 0.16, 16, 48)
        const stator = new THREE.Mesh(statorGeo, mkSolid(0x007ac3, 0.72, 0.28))
        mkEdges(statorGeo, stator, 0xbae6fd)
        lStator.add(stator)
        const ballGeo = new THREE.SphereGeometry(0.13, 14, 14)
        const ballMat = mkSolid(0xe2e8f0, 0.96, 0.12)
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2
          const ball = new THREE.Mesh(ballGeo, ballMat)
          ball.position.set(Math.cos(a) * 1.48, Math.sin(a) * 1.48, 0)
          lStator.add(ball)
        }
        root.add(lStator)
        layers.push({ group: lStator, offsetZ: -1.1, spin: -0.25 })

        // Layer 3: Main Drive Spur Gear
        const lMain = new THREE.Group()
        const mainGeo = makeRingGear(28, 1.82, 1.62, 0.62, 0.36)
        const mainMesh = new THREE.Mesh(mainGeo, mkSolid(0x7ab4e8, 0.88, 0.22))
        mkEdges(mainGeo, mainMesh, 0x38bdf8)
        lMain.add(mainMesh)
        root.add(lMain)
        layers.push({ group: lMain, offsetZ: 0.0, spin: 0.35 })

        // Layer 4: Planetary Gear Carrier
        const lPlan = new THREE.Group()
        const pGeo = makeRingGear(12, 0.56, 0.43, 0.16, 0.28)
        const pMat = mkSolid(0x2563eb, 0.82, 0.24)
        const pMeshes: Array<InstanceType<typeof THREE.Mesh>> = []
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2
          const g = new THREE.Mesh(pGeo, pMat)
          g.position.set(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0)
          mkEdges(pGeo, g, 0x7dd3fc)
          lPlan.add(g)
          pMeshes.push(g)
        }
        root.add(lPlan)
        layers.push({ group: lPlan, offsetZ: 1.15, spin: -0.18 })

        // Layer 5: Front Impeller Cone + Drive Shaft
        const lFront = new THREE.Group()
        const shaftGeo = new THREE.CylinderGeometry(0.28, 0.28, 3.6, 24)
        shaftGeo.rotateX(Math.PI / 2)
        const shaft = new THREE.Mesh(shaftGeo, mkSolid(0xdbeafe, 0.94, 0.16))
        shaft.position.z = -1.2
        lFront.add(shaft)

        const noseGeo = new THREE.ConeGeometry(0.86, 1.05, 24)
        noseGeo.rotateX(Math.PI / 2)
        const nose = new THREE.Mesh(noseGeo, mkSolid(0x0d2b57, 0.85, 0.25))
        nose.position.z = 0.55
        mkEdges(noseGeo, nose, 0x67e8f9)
        lFront.add(nose)
        root.add(lFront)
        layers.push({ group: lFront, offsetZ: 2.35, spin: 0.65 })

        // Central axis dashed guideline
        const axisGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, -4),
          new THREE.Vector3(0, 0, 4.2),
        ])
        const axisLine = new THREE.Line(
          axisGeo,
          new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.18, gapSize: 0.12, transparent: true, opacity: 0.5 }),
        )
        axisLine.computeLineDistances()
        root.add(axisLine)

        // Drag-to-orbit state
        let isDragging = false
        let lastX = 0
        let lastY = 0
        let rotY = -0.58
        let rotX = 0.28
        let curExplode = explodeRef.current

        const onDown = (e: PointerEvent) => {
          isDragging = true
          lastX = e.clientX
          lastY = e.clientY
          renderer.domElement.style.cursor = 'grabbing'
        }
        const onMove = (e: PointerEvent) => {
          if (!isDragging) return
          const dx = e.clientX - lastX
          const dy = e.clientY - lastY
          lastX = e.clientX
          lastY = e.clientY
          rotY += dx * 0.008
          rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.008))
        }
        const onUp = () => {
          isDragging = false
          renderer.domElement.style.cursor = 'grab'
        }
        const onResize = () => {
          if (!host) return
          const w = host.clientWidth || 640
          const h = host.clientHeight || 480
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }

        renderer.domElement.addEventListener('pointerdown', onDown)
        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', onUp)
        window.addEventListener('resize', onResize, { passive: true })
        cleanupFns.push(() => {
          renderer.domElement.removeEventListener('pointerdown', onDown)
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', onUp)
          window.removeEventListener('resize', onResize)
        })

        setReady(true)
        const clock = new THREE.Clock()
        let prevWire = false

        const loop = () => {
          if (disposed) return
          raf = requestAnimationFrame(loop)
          const t = clock.getElapsedTime()

          if (spinRef.current && !isDragging && !reduced) {
            rotY += 0.0035
          }

          curExplode += (explodeRef.current - curExplode) * 0.08
          layers.forEach((l) => {
            l.group.position.z = l.offsetZ * curExplode
            if (!reduced && l.spin !== 0) l.group.rotation.z = t * l.spin
          })
          pMeshes.forEach((pm) => {
            if (!reduced) pm.rotation.z = t * 0.9
          })

          if (wireRef.current !== prevWire) {
            prevWire = wireRef.current
            solids.forEach((s) => {
              s.opacity = prevWire ? 0.1 : 0.94
            })
            wires.forEach((w) => {
              w.opacity = prevWire ? 0.95 : 0.55
            })
          }

          root.rotation.y = rotY
          root.rotation.x = rotX
          renderer.render(scene, camera)
        }
        loop()

        cleanupFns.push(() => {
          cancelAnimationFrame(raf)
          renderer.dispose()
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
        })
      } catch {
        setReady(false)
      }
    }

    init()
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      cleanupFns.forEach((f) => f())
    }
  }, [])

  return (
    <div className={`relative flex flex-col overflow-hidden border border-rule bg-[#10203a] ${className}`}>
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0d1c33] px-4 py-2.5 text-[13px] font-medium uppercase tracking-wider text-white/75">
        <span className="font-mono">3D Assembly Viewer · Drag to Orbit</span>
        <span className="text-[#7cc4ec]">Interactive CAD</span>
      </div>

      <div
        ref={hostRef}
        className={`h-[300px] w-full flex-1 sm:h-[360px] transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0d1c33] px-4 py-3 text-white">
        <label className="flex min-w-[160px] flex-1 items-center gap-3 text-[13px] font-semibold uppercase tracking-wider text-white/80">
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#7cc4ec]" />
          <span className="shrink-0">Explode</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(parseFloat(e.target.value))}
            className="h-1 w-full cursor-pointer accent-[#007ac3]"
          />
          <span className="num w-9 text-right font-mono text-[#7cc4ec]">{Math.round(explode * 100)}%</span>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[13px] font-semibold uppercase tracking-wide transition ${
              wireframe ? 'border-[#007ac3] bg-[#007ac3] text-white' : 'border-white/20 text-white/80 hover:bg-white/10'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            {wireframe ? 'Wireframe' : 'Solid'}
          </button>
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[13px] font-semibold uppercase tracking-wide transition ${
              autoSpin ? 'border-[#007ac3] bg-[#007ac3] text-white' : 'border-white/20 text-white/80 hover:bg-white/10'
            }`}
          >
            <RotateCw className="h-3.5 w-3.5" />
            Rotate
          </button>
        </div>
      </div>
    </div>
  )
}
