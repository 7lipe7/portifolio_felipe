import { Suspense, lazy } from 'react'
import Nav from './pages/Nav.jsx'
import Sobre from './pages/Sobre.jsx'

const Info = lazy(() => import('./pages/Info.jsx'))
const Project = lazy(() => import('./pages/Project.jsx'))
const Footer = lazy(() => import('./pages/Footer.jsx'))

const LazySection = ({ children, fallback = null }) => (
  <Suspense fallback={fallback}>{children}</Suspense>
)

function App() {
  return (
    <div className="site-shell">
      <Nav />
      <Sobre />
      <LazySection>
        <Info />
      </LazySection>
      <LazySection>
        <Project />
      </LazySection>
      <LazySection>
        <Footer />
      </LazySection>
    </div>
  )
}

export default App
