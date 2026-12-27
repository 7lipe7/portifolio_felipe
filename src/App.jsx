import { Suspense, lazy } from 'react'
import Nav from './pages/Nav.jsx'
import Sobre from './pages/Sobre.jsx'

const Habilidades = lazy(() => import('./pages/Info.jsx'))
const Projetos = lazy(() => import('./pages/Project.jsx'))
const Rodape = lazy(() => import('./pages/Footer.jsx'))

const SecaoLazy = ({ children, fallback = null }) => (
  <Suspense fallback={fallback}>{children}</Suspense>
)

function App() {
  return (
    <div className="casca-site">
      <Nav />
      <Sobre />
      <SecaoLazy>
        <Habilidades />
      </SecaoLazy>
      <SecaoLazy>
        <Projetos />
      </SecaoLazy>
      <SecaoLazy>
        <Rodape />
      </SecaoLazy>
    </div>
  )
}

export default App
