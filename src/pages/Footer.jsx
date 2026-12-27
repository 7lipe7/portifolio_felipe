import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

import githubIcon from '../assets/icons8-github-96.png'
import linkedinIcon from '../assets/icons8-linkedin-96.png'
import '../pages/style/footer.css'

import { TEXTOS } from '../dados/textos.js'

const Rodape = () => {
  const refFormulario = useRef()
  const [status, setStatus] = useState({ tipo: '', mensagem: '' })
  const [carregando, setCarregando] = useState(false)

  const enviarEmail = (e) => {
    e.preventDefault()
    setCarregando(true)
    setStatus({ tipo: '', mensagem: '' })

    emailjs
      .sendForm(
        'service_7fzmzam',
        'template_r7ftzq7',
        refFormulario.current,
        't3xpFHcUaFXwPjm3Z'
      )
      .then(
        (resultado) => {
          console.log('EmailJS sucesso:', resultado.text)
          setStatus({
            tipo: 'sucesso',
            mensagem: TEXTOS.contato.sucesso,
          })
          refFormulario.current.reset()
        },
        (erro) => {
          console.error('Erro detalhado EmailJS:', erro)
          if (erro.status === 400) {
            setStatus({
              tipo: 'erro',
              mensagem: TEXTOS.contato.erroConfig,
            })
          } else {
            setStatus({
              tipo: 'erro',
              mensagem: TEXTOS.contato.erroGenerico,
            })
          }
        }
      )
      .finally(() => setCarregando(false))
  }

  return (
    <>
      <section className="contato" id="contato">
        <div className="conteudo-contato">
          <span className="sobrancelha clara">
            <span /> {TEXTOS.contato.label}
          </span>

          <h2>
            {TEXTOS.contato.titulo.antes}
            <em>{TEXTOS.contato.titulo.destaque}</em>
          </h2>

          <p>
            {TEXTOS.contato.descricao}
          </p>

          <button className="botao-contato" onClick={() => document.getElementById('form-contato')?.scrollIntoView({ behavior: 'smooth' })}>
            {TEXTOS.contato.button}
          </button>
        </div>
      </section>

      <section className="secao-formulario-contato" id="form-contato">
        <div className="conteudo-formulario-contato">

          <h2>{TEXTOS.contato.formulario}</h2>

          <form ref={refFormulario} onSubmit={enviarEmail} className="formulario-contato">
            <div className="grupo-formulario">
              <label htmlFor="usuario_nome">{TEXTOS.contato.nome}</label>
              <input
                type="text"
                id="usuario_nome"
                name="usuario_nome"
                placeholder={TEXTOS.contato.placeholderNome}
                required
                className="entrada-formulario"
              />
            </div>

            <div className="grupo-formulario">
              <label htmlFor="usuario_email">{TEXTOS.contato.email}</label>
              <input
                type="email"
                id="usuario_email"
                name="usuario_email"
                placeholder={TEXTOS.contato.placeholderEmail}
                required
                className="entrada-formulario"
              />
            </div>

            <div className="grupo-formulario">
              <label htmlFor="mensagem">{TEXTOS.contato.mensagem}</label>
              <textarea
                id="mensagem"
                name="mensagem"
                placeholder={TEXTOS.contato.placeholderMensagem}
                required
                rows={5}
                className="area-texto-formulario"
              />
            </div>

            <button
              type="submit"
              className="botao-contato botao-enviar"
              disabled={carregando}
            >
              {carregando ? TEXTOS.contato.enviando : TEXTOS.contato.enviar}
            </button>

            {status.mensagem && (
              <div
                className={`status-formulario ${status.tipo === 'sucesso' ? 'status-formulario-sucesso' : 'status-formulario-erro'}`}
              >
                {status.mensagem}
              </div>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="conteudo-rodape">
          <div className="marca-rodape">
            <p className="copia-rodape">
              {TEXTOS.rodape.copyright}
            </p>
            <div className="redes-rodape">
              <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" title={TEXTOS.rodape.github} className="link-rede-rodape">
                <img src={githubIcon} alt="GitHub" className="imagem-rede-rodape" loading="lazy" />
              </a>
              <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" title={TEXTOS.rodape.linkedin} className="link-rede-rodape">
                <img src={linkedinIcon} alt="LinkedIn" className="imagem-rede-rodape" loading="lazy" />
              </a>
            </div>
          </div>

          <div className="links-rodape">
            <div className="grupo-link-rodape">
              <span className="titulo-link-rodape">{TEXTOS.rodape.navegacao}</span>
              <a href="#inicio">{TEXTOS.rodape.inicio}</a>
              <a href="#sobre">{TEXTOS.rodape.sobre}</a>
              <a href="#habilidades">{TEXTOS.rodape.habilidades}</a>
              <a href="#projetos">{TEXTOS.rodape.projetos}</a>
            </div>
            <div className="grupo-link-rodape">
              <span className="titulo-link-rodape">{TEXTOS.rodape.contato}</span>
              <a href="mailto:felipe@example.com">{TEXTOS.rodape.email}</a>
              <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" >{TEXTOS.rodape.github}</a>
              <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer">{TEXTOS.rodape.linkedin}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Rodape
