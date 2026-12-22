import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../motion'

interface Props {
  className?: string
}

/**
 * Lightweight 3D animated terrain wireframe mesh & particle field
 * for dark navy hero/CTA/growth sections.
 */
export function AmbientGrid3D({ className = '' }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host || typeof window === 'undefined' || prefersReducedMotion()) return

    let disposed = false
    let raf = 0
    const cleanups: Array<() => void> = []

    const init = async () => {
      try {
        const THREE = await import('three')
        if (disposed || !host) return

        const width = host.clientWidth || 1200
        const height = host.clientHeight || 500
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setSize(width, height)
        renderer.domElement.style.display = 'block'
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100)
        camera.position.set(0, 4.5, 11)
        camera.lookAt(0, -1, 0)

        // Undulating precision wireframe wave surface
        const geo = new THREE.PlaneGeometry(34, 22, 46, 28)
        geo.rotateX(-Math.PI / 2)
        const basePos = new Float32Array(geo.attributes.position.array)
        const mat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          wireframe: true,
          transparent: true,
          opacity: 0.18,
        })
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.y = -2.2
        scene.add(mesh)

        // Floating stars/nodes
        const pCount = 120
        const pArr = new Float32Array(pCount * 3)
        for (let i = 0; i < pCount; i++) {
          pArr[i * 3] = (Math.random() - 0.5) * 28
          pArr[i * 3 + 1] = Math.random() * 8 - 1
          pArr[i * 3 + 2] = (Math.random() - 0.5) * 18
        }
        const pGeo = new THREE.BufferGeometry()
        pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3))
        const pts = new THREE.Points(
          pGeo,
          new THREE.PointsMaterial({ color: 0x7dd3fc, size: 0.08, transparent: true, opacity: 0.55 }),
        )
        scene.add(pts)

        let visible = true
        if (typeof IntersectionObserver !== 'undefined') {
          const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 })
          io.observe(host)
          cleanups.push(() => io.disconnect())
        }

        const onResize = () => {
          if (!host) return
          const w = host.clientWidth || 1200
          const h = host.clientHeight || 500
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
        }
        window.addEventListener('resize', onResize, { passive: true })
        cleanups.push(() => window.removeEventListener('resize', onResize))

        const clock = new THREE.Clock()
        const pos = geo.attributes.position as InstanceType<typeof THREE.BufferAttribute>

        const loop = () => {
          if (disposed) return
          raf = requestAnimationFrame(loop)
          if (!visible) return

          const t = clock.getElapsedTime()
          for (let i = 0; i < pos.count; i++) {
            const x = basePos[i * 3]
            const z = basePos[i * 3 + 2]
            pos.setY(i, Math.sin(x * 0.32 + t * 0.7) * 0.48 + Math.cos(z * 0.28 + t * 0.55) * 0.42)
          }
          pos.needsUpdate = true
          pts.rotation.y = t * 0.025
          renderer.render(scene, camera)
        }
        loop()

        cleanups.push(() => {
          cancelAnimationFrame(raf)
          renderer.dispose()
          if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement)
        })
      } catch {
        // graceful no-op
      }
    }

    init()
    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      cleanups.forEach((c) => c())
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} />
}
