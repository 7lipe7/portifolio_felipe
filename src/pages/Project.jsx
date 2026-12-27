import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import '../pages/style/Project.css'

import { PROJETOS, NOMES_PROJETOS_DESTAQUE } from '../dados/projetos.jsx'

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
    <section className="projetos" id="projetos">
      <div className="secao">
        <span className="rotulo-secao">Trabalhos</span>

        <div className="cabecalho-secao">
          <div>
            <h2>Meus <span>Projetos</span></h2>
          </div>
          <button
            type="button"
            className="projetos-alternar"
            aria-expanded={mostrarTodos}
            aria-controls="grade-projetos"
            onClick={() => setMostrarTodos((s) => !s)}
          >
            {mostrarTodos ? 'Ver menos projetos' : 'Ver mais projetos'}
          </button>
        </div>

        <div className="grade-projetos" id="grade-projetos">
          {projetosVisiveis.map((projeto, indice) => (
            <div className="card-projeto" key={projeto.nome}>
              <div className="imagem-projeto">
                <div className="barra-navegador">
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
                    className="imagem-projeto-zoom"
                  />
                )}
                <button
                  type="button"
                  className="abrir-projeto"
                  aria-label="Abrir projeto"
                  onClick={() => window.open(projeto.url, '_blank', 'noopener,noreferrer')}
                >
                  ir
                </button>
              </div>

              <div className="info-projeto">
                <div className="numero-projeto">{indice + 1}</div>
                <div>
                  <div className="tipo-projeto">{projeto.tecnologias}</div>
                  <h3>{projeto.nome}</h3>
                  <p>{projeto.descricao}</p>
                  <div className="pilha-tecnologica">
                    {projeto.tecnologias.split(' | ').map((tecnologia, i) => (
                      <span key={i}>{tecnologia}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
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
