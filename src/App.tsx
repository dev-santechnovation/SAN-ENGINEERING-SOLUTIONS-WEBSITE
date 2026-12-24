import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/Layout'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Preloader } from './components/ui/Preloader'
import { MotionProvider } from './motion/MotionProvider'
import Home from './pages/Home'
import Engineering from './pages/Engineering'
import ProductDevelopment from './pages/ProductDevelopment'
import DesignSupport from './pages/DesignSupport'
import DataConversion from './pages/DataConversion'
import Staffing from './pages/Staffing'
import Training from './pages/Training'
import Industries from './pages/Industries'
import HeavyMachinery from './pages/HeavyMachinery'
import Odc from './pages/Odc'
import About from './pages/About'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import Projects from './pages/Projects'
import NotFound from './pages/NotFound'
import Blogs from './pages/Blogs'
import BlogPost from './pages/BlogPost'
const Admin = lazy(() => import('./pages/Admin'))

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MotionProvider>
      <Preloader />
      <ErrorBoundary>
        <Routes>
          <Route path="admin" element={<Suspense fallback={<div className="grid min-h-screen place-items-center text-steel">Loading admin…</div>}><Admin /></Suspense>} />
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="engineering-services" element={<Engineering />} />
            <Route path="product-development" element={<ProductDevelopment />} />
            <Route path="design-support" element={<DesignSupport />} />
            <Route path="data-conversion" element={<DataConversion />} />
            <Route path="staffing-solutions" element={<Staffing />} />
            <Route path="training-services" element={<Training />} />
            <Route path="industries" element={<Industries />} />
            <Route path="odc" element={<Odc />} />
            <Route path="heavy-machinery" element={<HeavyMachinery />} />
            <Route path="about-us" element={<About />} />
            <Route path="contact-us" element={<Contact />} />
            <Route path="careers" element={<Careers />} />
            <Route path="products" element={<Projects type="Product" />} />
            <Route path="projects" element={<Projects type="Project" />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="blogs/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </MotionProvider>
    </MotionConfig>
  )
}
