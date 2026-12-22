import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../motion'

type RenderMode = 'hybrid' | 'blueprint' | 'solid'

interface Props {
  className?: string
  showControls?: boolean
}

/**
 * Interactive 3D CAD turbine & planetary gear assembly built with Three.js.
 * Dynamically imports Three.js only on the client so SSR prerendering stays clean.
 */
export function HeroScene3D({ className = '', showControls = false }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<RenderMode>('hybrid')
  const modeRef = useRef<RenderMode>(mode)
  useEffect(() => {
    modeRef.current = mode
  }, [mode])
  const [ready, setReady] = useState(false)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host || typeof window === 'undefined') return

    let disposed = false
    let raf = 0
    let cleanupFns: Array<() => void> = []

    const init = async () => {
      try {
        const THREE = await import('three')
        if (disposed || !host) return

        const reduced = prefersReducedMotion()
        const width = host.clientWidth || 800
        const height = host.clientHeight || 600

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.25
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        scene.fog = new THREE.FogExp2(0x071426, 0.044)

        // Procedural PMREM studio environment so metallic surfaces reflect realistic highlights
        const pmrem = new THREE.PMREMGenerator(renderer)
        const envScene = new THREE.Scene()
        envScene.background = new THREE.Color(0x07162c)
        const panel1 = new THREE.Mesh(
          new THREE.PlaneGeometry(14, 6),
          new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.DoubleSide }),
        )
        panel1.position.set(6, 7, 5)
        panel1.lookAt(0, 0, 0)
        envScene.add(panel1)
        const panel2 = new THREE.Mesh(
          new THREE.PlaneGeometry(12, 8),
          new THREE.MeshBasicMaterial({ color: 0x0088dd, side: THREE.DoubleSide }),
        )
        panel2.position.set(-7, 2, -4)
        panel2.lookAt(0, 0, 0)
        envScene.add(panel2)
        const panel3 = new THREE.Mesh(
          new THREE.PlaneGeometry(10, 4),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc, side: THREE.DoubleSide }),
        )
        panel3.position.set(0, -6, 6)
        panel3.lookAt(0, 0, 0)
        envScene.add(panel3)
        const envRT = pmrem.fromScene(envScene, 0.04)
        scene.environment = envRT.texture
        pmrem.dispose()

        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
        camera.position.set(0.6, 0.4, 9.2)

        // Cinematic studio lighting
        scene.add(new THREE.AmbientLight(0x88b8ff, 0.65))
        const keyLight = new THREE.DirectionalLight(0x7fd4ff, 2.8)
        keyLight.position.set(6, 7, 8)
        scene.add(keyLight)

        const rimLight = new THREE.DirectionalLight(0x007ac3, 3.2)
        rimLight.position.set(-7, -3, -5)
        scene.add(rimLight)

        const corePoint = new THREE.PointLight(0x38bdf8, 4.5, 18)
        corePoint.position.set(0, 0, 2.2)
        scene.add(corePoint)

        // Master root group shifted subtly right for desktop hero balance
        const root = new THREE.Group()
        scene.add(root)

        // Shared materials updated dynamically by mode switcher
        const metalMats: Array<InstanceType<typeof THREE.MeshStandardMaterial>> = []
        const wireMats: Array<InstanceType<typeof THREE.LineBasicMaterial>> = []
        const accentMats: Array<InstanceType<typeof THREE.MeshStandardMaterial>> = []

        const createMetalMat = (color: number, roughness = 0.25, metalness = 0.88) => {
          const m = new THREE.MeshStandardMaterial({
            color,
            roughness,
            metalness,
            transparent: true,
            opacity: 0.92,
          })
          metalMats.push(m)
          return m
        }

        const createAccentMat = (color: number, emissive: number, intensity = 0.65) => {
          const m = new THREE.MeshStandardMaterial({
            color,
            emissive,
            emissiveIntensity: intensity,
            roughness: 0.18,
            metalness: 0.72,
            transparent: true,
            opacity: 0.96,
          })
          accentMats.push(m)
          return m
        }

        const addEdges = (
          geo: InstanceType<typeof THREE.BufferGeometry>,
          parent: InstanceType<typeof THREE.Object3D>,
          color = 0x38bdf8,
          opacity = 0.68,
          threshold = 22,
        ) => {
          const edges = new THREE.EdgesGeometry(geo as never, threshold)
          const mat = new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
          wireMats.push(mat)
          const lines = new THREE.LineSegments(edges, mat)
          parent.add(lines)
          return lines
        }

        // Helper: create a crisp extruded precision gear shape
        const makeGearGeometry = (
          teeth: number,
          outerR: number,
          innerR: number,
          holeR: number,
          depth: number,
        ) => {
          const shape = new THREE.Shape()
          const step = (Math.PI * 2) / teeth
          for (let i = 0; i < teeth; i++) {
            const a0 = i * step
            const a1 = a0 + step * 0.22
            const a2 = a0 + step * 0.32
            const a3 = a0 + step * 0.62
            const a4 = a0 + step * 0.72
            if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR)
            else shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR)
            shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR)
            shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR)
            shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR)
            shape.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR)
          }
          shape.closePath()
          if (holeR > 0.05) {
            const hole = new THREE.Path()
            hole.absarc(0, 0, holeR, 0, Math.PI * 2, true)
            shape.holes.push(hole)
          }
          const geo = new THREE.ExtrudeGeometry(shape, {
            depth,
            bevelEnabled: true,
            bevelThickness: 0.035,
            bevelSize: 0.025,
            bevelSegments: 2,
            curveSegments: 24,
          })
          geo.center()
          return geo
        }

        // --- 1. Central Turbine Core & Fan Blades ---
        const rotorGroup = new THREE.Group()
        root.add(rotorGroup)

        const hubGeo = new THREE.CylinderGeometry(0.42, 0.72, 1.35, 32)
        hubGeo.rotateX(Math.PI / 2)
        const hubMesh = new THREE.Mesh(hubGeo, createAccentMat(0x0d2b57, 0x007ac3, 0.45))
        addEdges(hubGeo, hubMesh, 0x67e8f9, 0.5, 25)
        rotorGroup.add(hubMesh)

        const bladeGeo = new THREE.BoxGeometry(0.08, 1.48, 0.42)
        const bladeMat = createMetalMat(0xdbeafe, 0.16, 0.96)
        const bladeCount = 24
        for (let i = 0; i < bladeCount; i++) {
          const angle = (i / bladeCount) * Math.PI * 2
          const pivot = new THREE.Group()
          pivot.rotation.z = angle
          const blade = new THREE.Mesh(bladeGeo, bladeMat)
          blade.position.set(0, 1.25, 0)
          blade.rotation.y = 0.52
          addEdges(bladeGeo, blade, 0x38bdf8, 0.48, 10)
          pivot.add(blade)
          rotorGroup.add(pivot)
        }

        // Sculpted curved aerodynamic nacelle shroud ring (organic lathe profile)
        const shroudPts = [
          new THREE.Vector2(2.04, -0.58),
          new THREE.Vector2(2.18, -0.35),
          new THREE.Vector2(2.26, 0.0),
          new THREE.Vector2(2.18, 0.36),
          new THREE.Vector2(2.04, 0.54),
          new THREE.Vector2(1.94, 0.32),
          new THREE.Vector2(1.96, -0.32),
          new THREE.Vector2(2.04, -0.58),
        ]
        const shroudGeo = new THREE.LatheGeometry(shroudPts, 64)
        shroudGeo.rotateX(Math.PI / 2)
        const shroudMesh = new THREE.Mesh(shroudGeo, createMetalMat(0x164180, 0.22, 0.94))
        addEdges(shroudGeo, shroudMesh, 0x7dd3fc, 0.32, 32)
        root.add(shroudMesh)

        // Glowing inner plasma / energy ring
        const coreRingGeo = new THREE.TorusGeometry(0.82, 0.045, 16, 64)
        const coreRingMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.9,
        })
        const coreRing = new THREE.Mesh(coreRingGeo, coreRingMat)
        coreRing.position.z = 0.45
        rotorGroup.add(coreRing)

        // --- 2. Outer Counter-Rotating Precision Ring Gear ---
        const outerGearGroup = new THREE.Group()
        outerGearGroup.position.z = -0.35
        root.add(outerGearGroup)

        const outerGearGeo = makeGearGeometry(36, 2.52, 2.28, 2.02, 0.38)
        const outerGear = new THREE.Mesh(outerGearGeo, createMetalMat(0x1e4a82, 0.3, 0.85))
        addEdges(outerGearGeo, outerGear, 0x38bdf8, 0.72, 22)
        outerGearGroup.add(outerGear)

        // Outer structural casing rings
        const casingGeo = new THREE.TorusGeometry(2.74, 0.08, 12, 80)
        const casing = new THREE.Mesh(casingGeo, createAccentMat(0x174b97, 0x007ac3, 0.35))
        outerGearGroup.add(casing)

        // --- 3. Planetary Satellite Gears orbiting at 3 points ---
        const planets: Array<{ mesh: InstanceType<typeof THREE.Mesh>; angle: number }> = []
        const planetRing = new THREE.Group()
        planetRing.position.z = 0.65
        root.add(planetRing)

        const planetGeo = makeGearGeometry(14, 0.64, 0.5, 0.19, 0.24)
        const planetMat = createMetalMat(0x6ea8e0, 0.22, 0.9)
        for (let i = 0; i < 3; i++) {
          const angle = (i / 3) * Math.PI * 2
          const gear = new THREE.Mesh(planetGeo, planetMat)
          gear.position.set(Math.cos(angle) * 1.56, Math.sin(angle) * 1.56, 0)
          addEdges(planetGeo, gear, 0xbae6fd, 0.75, 22)
          planetRing.add(gear)
          planets.push({ mesh: gear, angle })
        }

        // --- 4. Floating CAD Measurement Gimbal Rings ---
        const gimbal1 = new THREE.Group()
        const ring1Geo = new THREE.TorusGeometry(3.38, 0.018, 8, 120)
        const ring1Mat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.42,
        })
        gimbal1.add(new THREE.Mesh(ring1Geo, ring1Mat))

        // Tick marks around outer CAD compass ring
        const ticksPts: number[] = []
        const tickCount = 72
        for (let i = 0; i < tickCount; i++) {
          const a = (i / tickCount) * Math.PI * 2
          const r1 = 3.46
          const r2 = i % 6 === 0 ? 3.74 : 3.59
          ticksPts.push(Math.cos(a) * r1, Math.sin(a) * r1, 0, Math.cos(a) * r2, Math.sin(a) * r2, 0)
        }
        const ticksGeo = new THREE.BufferGeometry()
        ticksGeo.setAttribute('position', new THREE.Float32BufferAttribute(ticksPts, 3))
        const ticksMat = new THREE.LineBasicMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
        })
        wireMats.push(ticksMat)
        gimbal1.add(new THREE.LineSegments(ticksGeo, ticksMat))
        root.add(gimbal1)

        const gimbal2 = new THREE.Group()
        const ring2Geo = new THREE.TorusGeometry(3.95, 0.014, 8, 120)
        const ring2Mat = new THREE.MeshBasicMaterial({
          color: 0x007ac3,
          transparent: true,
          opacity: 0.32,
        })
        gimbal2.add(new THREE.Mesh(ring2Geo, ring2Mat))
        gimbal2.rotation.x = Math.PI * 0.32
        gimbal2.rotation.y = Math.PI * 0.2
        root.add(gimbal2)

        // Glowing orbital node beacons
        const beaconGeo = new THREE.SphereGeometry(0.085, 16, 16)
        const beaconMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2
          const b = new THREE.Mesh(beaconGeo, beaconMat)
          b.position.set(Math.cos(a) * 3.38, Math.sin(a) * 3.38, 0)
          gimbal1.add(b)
        }

        // --- 5. Perspective Holographic Engineering Floor Grid ---
        const grid = new THREE.GridHelper(32, 32, 0x007ac3, 0x0d2b57)
        grid.position.y = -3.8
        const gMat = grid.material as unknown as InstanceType<typeof THREE.LineBasicMaterial> | Array<InstanceType<typeof THREE.LineBasicMaterial>>
        if (Array.isArray(gMat)) {
          gMat.forEach((m) => {
            m.transparent = true
            m.opacity = 0.28
          })
        } else {
          gMat.transparent = true
          gMat.opacity = 0.28
        }
        scene.add(grid)

        // --- 6. Ambient Precision Particle Cloud ---
        const pCount = 420
        const pPos = new Float32Array(pCount * 3)
        for (let i = 0; i < pCount; i++) {
          const r = 3.2 + Math.random() * 11
          const theta = Math.random() * Math.PI * 2
          const y = (Math.random() - 0.5) * 9
          pPos[i * 3] = Math.cos(theta) * r
          pPos[i * 3 + 1] = y
          pPos[i * 3 + 2] = Math.sin(theta) * r - 2
        }
        const pGeo = new THREE.BufferGeometry()
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
        const pMat = new THREE.PointsMaterial({
          color: 0x67e8f9,
          size: 0.055,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
        const particles = new THREE.Points(pGeo, pMat)
        scene.add(particles)

        // Pointer & Scroll tracking
        let targetMouseX = 0
        let targetMouseY = 0
        let mouseX = 0
        let mouseY = 0
        let scrollY = window.scrollY || 0
        let inViewport = true

        const onPointerMove = (e: PointerEvent) => {
          targetMouseX = (e.clientX / window.innerWidth) * 2 - 1
          targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1
        }
        const onScroll = () => {
          scrollY = window.scrollY || 0
        }
        const onResize = () => {
          if (!host) return
          const w = host.clientWidth || 800
          const h = host.clientHeight || 600
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }

        window.addEventListener('pointermove', onPointerMove, { passive: true })
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onResize, { passive: true })
        cleanupFns.push(() => {
          window.removeEventListener('pointermove', onPointerMove)
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('resize', onResize)
        })

        if (typeof IntersectionObserver !== 'undefined') {
          const io = new IntersectionObserver(
            ([entry]) => {
              inViewport = entry.isIntersecting
            },
            { threshold: 0 },
          )
          io.observe(host)
          cleanupFns.push(() => io.disconnect())
        }

        const applyMode = (m: RenderMode) => {
          const isBlue = m === 'blueprint'
          const isSolid = m === 'solid'
          metalMats.forEach((mat) => {
            mat.opacity = isBlue ? 0.14 : 0.94
            mat.wireframe = false
          })
          accentMats.forEach((mat) => {
            mat.opacity = isBlue ? 0.18 : 0.96
          })
          wireMats.forEach((mat) => {
            mat.opacity = isBlue ? 0.95 : isSolid ? 0.1 : 0.62
          })
        }

        setReady(true)
        const clock = new THREE.Clock()
        let prevMode: RenderMode | null = null

        const renderFrame = () => {
          if (disposed) return
          raf = requestAnimationFrame(renderFrame)
          if (!inViewport && !reduced) return

          const t = clock.getElapsedTime()
          const curMode = modeRef.current
          if (curMode !== prevMode) {
            applyMode(curMode)
            prevMode = curMode
          }

          // Smooth pointer lerp
          mouseX += (targetMouseX - mouseX) * 0.045
          mouseY += (targetMouseY - mouseY) * 0.045

          const speed = reduced ? 0 : 1
          rotorGroup.rotation.z = t * 0.28 * speed
          outerGearGroup.rotation.z = -t * 0.11 * speed
          planetRing.rotation.z = t * 0.16 * speed
          planets.forEach((p) => {
            p.mesh.rotation.z = -t * 0.55 * speed
          })

          gimbal1.rotation.x = Math.sin(t * 0.35 * speed) * 0.28 + 0.18
          gimbal1.rotation.y = t * 0.14 * speed
          gimbal2.rotation.x = Math.PI * 0.32 + Math.cos(t * 0.28 * speed) * 0.2
          gimbal2.rotation.z = -t * 0.1 * speed

          particles.rotation.y = t * 0.03 * speed

          // Subtle breathing & mouse tilt — shifted cleanly right so left copy has full breathing room
          const scrollNorm = Math.min(scrollY / 900, 1)
          const vw = window.innerWidth
          const desktopShift = vw >= 1400 ? 2.55 : vw >= 1024 ? 2.35 : 0
          const scaleFactor = vw >= 1400 ? 0.94 : vw >= 1024 ? 0.78 : 0.68
          root.scale.setScalar(scaleFactor)
          root.position.x = desktopShift
          root.position.y = Math.sin(t * 0.7 * speed) * 0.1 - scrollNorm * 0.55
          root.rotation.y = -0.36 + mouseX * 0.24
          root.rotation.x = 0.1 - mouseY * 0.15 + scrollNorm * 0.22

          camera.position.z = 9.4 - scrollNorm * 1.2
          camera.lookAt(desktopShift * 0.18, -scrollNorm * 0.2, 0)

          renderer.render(scene, camera)
        }

        renderFrame()

        cleanupFns.push(() => {
          cancelAnimationFrame(raf)
          envRT.dispose()
          renderer.dispose()
          if (renderer.domElement.parentNode === host) {
            host.removeChild(renderer.domElement)
          }
          scene.traverse((obj) => {
            const o = obj as { geometry?: { dispose?: () => void }; material?: unknown }
            o.geometry?.dispose?.()
            if (Array.isArray(o.material)) {
              o.material.forEach((m) => (m as { dispose?: () => void })?.dispose?.())
            } else {
              (o.material as { dispose?: () => void } | undefined)?.dispose?.()
            }
          })
        })
      } catch {
        setFallback(true)
      }
    }

    init()

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      cleanupFns.forEach((fn) => fn())
    }
  }, [])

  if (fallback) return null

  return (
    <div className={`relative h-full w-full ${className}`}>
      <div
        ref={hostRef}
        className={`h-full w-full transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      />
      {showControls && ready && (
        <div
          className="absolute bottom-6 right-6 z-20 flex items-center gap-1 rounded-full border border-white/15 bg-[#071426]/75 p-1 backdrop-blur-md"
          role="group"
          aria-label="3D CAD render mode"
        >
          {(
            [
              ['hybrid', 'CAD + Solid'],
              ['blueprint', 'Blueprint'],
              ['solid', 'Metallic'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-all duration-300 ${
                mode === id
                  ? 'bg-blue text-white shadow-[0_0_20px_rgba(0,122,195,0.65)]'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
