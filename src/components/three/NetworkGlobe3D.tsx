import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../motion'

interface Props {
  className?: string
}

const HUBS = [
  { name: 'Coimbatore HQ', lat: 11.0168, lon: 76.9558, primary: true },
  { name: 'Erode', lat: 11.341, lon: 77.7172, primary: true },
  { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, primary: false },
  { name: 'Pune', lat: 18.5204, lon: 73.8567, primary: false },
  { name: 'Hyderabad', lat: 17.385, lon: 78.4867, primary: false },
  { name: 'Mumbai', lat: 19.076, lon: 72.8777, primary: false },
  { name: 'Delhi NCR', lat: 28.6139, lon: 77.209, primary: false },
  { name: 'Jamshedpur', lat: 22.8046, lon: 86.2029, primary: false },
  // Global engineering corridor accents
  { name: 'Munich', lat: 48.1351, lon: 11.582, primary: false },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, primary: false },
  { name: 'Detroit', lat: 42.3314, lon: -83.0458, primary: false },
]

/**
 * Interactive 3D Engineering Network Globe with glowing arc connections,
 * rotating latitude/longitude wireframe rings, pulsing hub beacons, and drag-to-orbit.
 */
export function NetworkGlobe3D({ className = '' }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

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
        const width = host.clientWidth || 500
        const height = host.clientHeight || 460

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height)
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        renderer.domElement.style.cursor = 'grab'
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
        camera.position.set(0, 0.6, 6.2)

        const globeGroup = new THREE.Group()
        // Angle initially toward India (Coimbatore ~77°E)
        globeGroup.rotation.y = -Math.PI * 0.92
        globeGroup.rotation.x = 0.24
        scene.add(globeGroup)

        const R = 2.05

        // Inner dark sapphire sphere core
        const coreGeo = new THREE.SphereGeometry(R * 0.985, 48, 48)
        const coreMat = new THREE.MeshBasicMaterial({
          color: 0x0a1e3f,
          transparent: true,
          opacity: 0.78,
        })
        globeGroup.add(new THREE.Mesh(coreGeo, coreMat))

        // Crisp dot-matrix sphere surface
        const dotCount = 1200
        const dotPositions = new Float32Array(dotCount * 3)
        for (let i = 0; i < dotCount; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount)
          const theta = Math.PI * (1 + Math.sqrt(5)) * i
          dotPositions[i * 3] = R * Math.sin(phi) * Math.cos(theta)
          dotPositions[i * 3 + 1] = R * Math.cos(phi)
          dotPositions[i * 3 + 2] = R * Math.sin(phi) * Math.sin(theta)
        }
        const dotGeo = new THREE.BufferGeometry()
        dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3))
        const dotMat = new THREE.PointsMaterial({
          color: 0x38bdf8,
          size: 0.036,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
        })
        globeGroup.add(new THREE.Points(dotGeo, dotMat))

        // Outer wireframe CAD atmosphere ring
        const wireGeo = new THREE.IcosahedronGeometry(R * 1.02, 2)
        const wireMat = new THREE.LineBasicMaterial({
          color: 0x007ac3,
          transparent: true,
          opacity: 0.24,
        })
        globeGroup.add(new THREE.LineSegments(new THREE.WireframeGeometry(wireGeo), wireMat))

        // Orbital tilted rings
        const orb1 = new THREE.Mesh(
          new THREE.TorusGeometry(R * 1.24, 0.012, 8, 96),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 }),
        )
        orb1.rotation.x = Math.PI * 0.42
        orb1.rotation.y = 0.2
        globeGroup.add(orb1)

        const orb2 = new THREE.Mesh(
          new THREE.TorusGeometry(R * 1.38, 0.008, 8, 96),
          new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.28 }),
        )
        orb2.rotation.x = Math.PI * 0.56
        orb2.rotation.y = -0.35
        globeGroup.add(orb2)

        const latLonToVec = (lat: number, lon: number, radius: number) => {
          const phi = ((90 - lat) * Math.PI) / 180
          const theta = ((lon + 180) * Math.PI) / 180
          return new THREE.Vector3(
            -radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta),
          )
        }

        const hubVecs = HUBS.map((h) => ({ ...h, pos: latLonToVec(h.lat, h.lon, R * 1.015) }))
        const pulseRings: Array<{ mesh: InstanceType<typeof THREE.Mesh>; phase: number }> = []

        // Glowing hub pins + pulse rings
        hubVecs.forEach((h, idx) => {
          const pin = new THREE.Mesh(
            new THREE.SphereGeometry(h.primary ? 0.07 : 0.045, 14, 14),
            new THREE.MeshBasicMaterial({ color: h.primary ? 0xffffff : 0x67e8f9 }),
          )
          pin.position.copy(h.pos)
          globeGroup.add(pin)

          const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.06, 0.095, 24),
            new THREE.MeshBasicMaterial({
              color: h.primary ? 0x38bdf8 : 0x7dd3fc,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.8,
            }),
          )
          ring.position.copy(h.pos)
          ring.lookAt(h.pos.clone().multiplyScalar(2))
          globeGroup.add(ring)
          pulseRings.push({ mesh: ring, phase: idx * 0.6 })
        })

        // Animated Bezier connection arcs radiating from Coimbatore HQ
        const origin = hubVecs[0].pos
        const pulses: Array<{
          curve: InstanceType<typeof THREE.QuadraticBezierCurve3>
          dot: InstanceType<typeof THREE.Mesh>
          speed: number
          offset: number
        }> = []

        hubVecs.slice(1).forEach((dest, idx) => {
          const mid = origin.clone().add(dest.pos).multiplyScalar(0.5)
          const dist = origin.distanceTo(dest.pos)
          mid.normalize().multiplyScalar(R + Math.min(dist * 0.42, 1.15))

          const curve = new THREE.QuadraticBezierCurve3(origin, mid, dest.pos)
          const pts = curve.getPoints(44)
          const lineGeo = new THREE.BufferGeometry().setFromPoints(pts)
          const lineMat = new THREE.LineBasicMaterial({
            color: idx < 8 ? 0x38bdf8 : 0x93c5fd,
            transparent: true,
            opacity: idx < 8 ? 0.72 : 0.45,
          })
          globeGroup.add(new THREE.Line(lineGeo, lineMat))

          const dot = new THREE.Mesh(
            new THREE.SphereGeometry(0.042, 10, 10),
            new THREE.MeshBasicMaterial({ color: 0xffffff }),
          )
          globeGroup.add(dot)
          pulses.push({ curve, dot, speed: 0.35 + (idx % 4) * 0.1, offset: idx * 0.23 })
        })

        // Drag interaction
        let dragging = false
        let lx = 0
        let ly = 0
        let rotY = globeGroup.rotation.y
        let rotX = globeGroup.rotation.x

        const onDown = (e: PointerEvent) => {
          dragging = true
          lx = e.clientX
          ly = e.clientY
          renderer.domElement.style.cursor = 'grabbing'
        }
        const onMove = (e: PointerEvent) => {
          if (!dragging) return
          rotY += (e.clientX - lx) * 0.008
          rotX = Math.max(-0.85, Math.min(0.85, rotX + (e.clientY - ly) * 0.008))
          lx = e.clientX
          ly = e.clientY
        }
        const onUp = () => {
          dragging = false
          renderer.domElement.style.cursor = 'grab'
        }
        const onResize = () => {
          if (!host) return
          const w = host.clientWidth || 500
          const h = host.clientHeight || 460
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

        const loop = () => {
          if (disposed) return
          raf = requestAnimationFrame(loop)
          const t = clock.getElapsedTime()

          if (!dragging && !reduced) {
            rotY += 0.0022
          }
          globeGroup.rotation.y = rotY
          globeGroup.rotation.x = rotX
          orb1.rotation.z = t * 0.16
          orb2.rotation.z = -t * 0.1

          pulseRings.forEach((p) => {
            const wave = (t * 0.9 + p.phase) % 2
            const scale = 1 + wave * 1.4
            p.mesh.scale.set(scale, scale, 1)
            ;(p.mesh.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = Math.max(0, 1 - wave / 2)
          })

          pulses.forEach((p) => {
            const u = (t * p.speed + p.offset) % 1
            p.dot.position.copy(p.curve.getPoint(u))
          })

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
    <div className={`relative ${className}`}>
      <div
        ref={hostRef}
        className={`h-[380px] w-full sm:h-[460px] transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        aria-label="Interactive 3D engineering network globe connecting Coimbatore and Erode with client sites across India and globally"
      />
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#071426]/65 px-3.5 py-1 text-[13px] font-semibold uppercase tracking-widest text-sky-300 backdrop-blur-md">
        Drag to spin 3D network
      </div>
    </div>
  )
}
