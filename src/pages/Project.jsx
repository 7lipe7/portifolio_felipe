import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import '../pages/style/Project.css'

import { PROJETOS, NOMES_PROJETOS_DESTAQUE } from '../dados/projetos.js'

const CatalogoProjetos = () => {
  const [mostrarTodos, setMostrarTodos] = useState(false)
  const [lightbox, setLightbox] = useState(null)

  const abrirLightbox = (imagens, indice) => setLightbox({ imagens, indice })
  const fecharLightbox = () => setLightbox(null)
  const irAnterior = () =>
    setLightbox((prev) =>
      prev
        ? { ...prev, indice: (prev.indice - 1 + prev.imagens.length) % prev.imagens.length }
        : null
    )
  const irProximo = () =>
    setLightbox((prev) =>
      prev
        ? { ...prev, indice: (prev.indice + 1) % prev.imagens.length }
        : null
    )

  const projetosVisiveis = mostrarTodos
    ? PROJETOS
    : PROJETOS.filter((projeto) => NOMES_PROJETOS_DESTAQUE.has(projeto.nome))

  return (
    <section className="projects" id="projetos">
      <div className="section">
        <span className="section-label">Trabalhos</span>

        <div className="section-heading">
          <div>
            <h2>Meus <span>Projetos</span></h2>
          </div>
        </div>

        <div className="project-grid" id="grade-projetos">
          {projetosVisiveis.map((projeto, indice) => (
            <div
              className={`project-card${mostrarTodos && !NOMES_PROJETOS_DESTAQUE.has(projeto.nome) ? ' project-card-reveal' : ''}`}
              key={projeto.nome}
            >
              <div className="project-image">
                <div className="browser-bar">
                  <i />
                  <i />
                  <i />
                  <span>{projeto.nome}</span>
                </div>
                {projeto.imagens && projeto.imagens.length > 0 && (
                  <img
                    src={projeto.imagens[0]}
                    alt={`${projeto.nome} - capa`}
                    loading="lazy"
                    onClick={() => abrirLightbox(projeto.imagens, 0)}
                    className="project-img-zoom"
                  />
                )}
                <button
                  type="button"
                  className="open-project"
                  aria-label="Abrir projeto"
                  onClick={() => window.open(projeto.url, '_blank', 'noopener,noreferrer')}
                >
                  ir
                </button>
              </div>

              <div className="project-info">
                <div className="project-number">{indice + 1}</div>
                <div>
                  <div className="project-type">{projeto.tecnologias}</div>
                  <h3>{projeto.nome}</h3>
                  <p>{projeto.descricao}</p>
                  <div className="stack">
                    {projeto.tecnologias.split(' | ').map((tecnologia, i) => (
                      <span key={i}>{tecnologia}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="projects-toggle"
          aria-expanded={mostrarTodos}
          aria-controls="grade-projetos"
          onClick={() => setMostrarTodos((s) => !s)}
        >
          {mostrarTodos ? 'Ver menos projetos' : 'Ver mais projetos'}
        </button>
      </div>

      {lightbox && (
        <Lightbox
          estaAberto
          imagens={lightbox.imagens}
          indiceAtual={lightbox.indice}
          onFechar={fecharLightbox}
          onAnterior={irAnterior}
          onProximo={irProximo}
        />
      )}
    </section>
  )
}

export default CatalogoProjetos
