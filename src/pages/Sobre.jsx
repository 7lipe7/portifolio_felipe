import React, { useEffect, useRef, useState } from 'react'
import Typed from 'typed.js'
import perfil from '../assets/pessoal.jpg'
import gitHub from '../assets/icons8-github-96.png'
import linkedin from '../assets/icons8-linkedin-96.png'
import '../pages/style/Sobre.css'

import { TEXTOS } from '../dados/textos.js'

const rolarParaSecao = (id) => {
  const elemento = document.getElementById(id)
  if (elemento) {
    elemento.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const habilidadesRotativas = ['React', 'Node.js', 'PHP', 'TypeScript', 'JavaScript', 'MySQL', 'Git', 'Docker']

const Sobre = () => {
  const refDigitacao = useRef(null)
  const [habilidadeUm, setHabilidadeUm] = useState(habilidadesRotativas[0])
  const [habilidadeDois, setHabilidadeDois] = useState(habilidadesRotativas[1])
  const [animando, setAnimando] = useState(false)

  useEffect(() => {
    const digitacao = new Typed(refDigitacao.current, {
      strings: [
        'Depuração e análise de código',
        'Identificação e correção de bugs',
        'Investigação e resolução de problemas técnicos',
        'Análise e otimização de código',
        'Escrevendo código organizado e reutilizável',
        'Aplicando boas práticas de programação',

        'Desenvolvedor Web em formação',
        'Estudante de Desenvolvimento de Software',
        'Desenvolvimento Full Stack',
        'FATEC | Desenvolvimento de Software Multiplataforma',

        'Desenvolvimento com JavaScript',
        'Desenvolvimento com TypeScript',
        'Desenvolvimento com PHP',
        'Programação em C',
        'Programação em Java',
        'Desenvolvimento com Python',
        'Consultas e manipulação de dados com SQL',

        'Desenvolvimento Front-end com React',
        'Desenvolvimento Back-end com Node.js',
        'Construção de aplicações web Full Stack',
        'Desenvolvimento e integração de APIs REST',
        'Criação de interfaces responsivas',
        'Integração de aplicações com Supabase',

        'Modelagem e gerenciamento de bancos de dados',
        'Trabalhando com MySQL e PostgreSQL',
        'Versionamento de código com Git e GitHub',
        'Containerização de aplicações com Docker',
        'Desenvolvimento em ambientes Linux',

        'Transformando ideias em soluções digitais',
        'Construindo aplicações web funcionais',
        'Aprendizado contínuo em tecnologia',
        'Explorando novas tecnologias e ferramentas'
      ],

      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    })

    const intervalo = setInterval(() => {
      setAnimando(true)
      setTimeout(() => {
        setHabilidadeUm((prev) => {
          const i = habilidadesRotativas.indexOf(prev)
          return habilidadesRotativas[(i + 1) % habilidadesRotativas.length]
        })
        setHabilidadeDois((prev) => {
          const i = habilidadesRotativas.indexOf(prev)
          return habilidadesRotativas[(i + 2) % habilidadesRotativas.length]
        })
        setAnimando(false)
      }, 500)
    }, 3000)

    return () => {
      digitacao.destroy()
      clearInterval(intervalo)
    }
  }, [])

  return (
    <>
      <section className="hero" id="inicio">
        <div className="brilho-hero" />

        <div className="texto-hero">
          <div className="sobrancelha">
            <span />
            {TEXTOS.sobre.disponivel}
          </div>

          <h1>
            Olá, eu sou <em>Felipe Santana</em><br />
            Desenvolvedor Web <em>Full Stack </em>
          </h1>

          <div className="copia-rotativa revelacao-texto">
            <em ref={refDigitacao} />
          </div>

          <p className="revelacao-texto">
            {TEXTOS.sobre.descricaoCurta}
          </p>

          <div className="acoes-hero">
            <button className="botao botao-primario" onClick={() => rolarParaSecao('projetos')}>
              {TEXTOS.sobre.buttonProjetos}
            </button>
            <button className="botao botao-secundario" onClick={() => rolarParaSecao('contato')}>
              {TEXTOS.sobre.buttonContato}
            </button>
          </div>

          <div className="redes-hero">
            <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src={gitHub} alt="GitHub" className="social-github-hero" loading="lazy" />
            </a>
            <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src={linkedin} alt="LinkedIn" className="social-linkedin-hero" loading="lazy" />
            </a>
          </div>
        </div>

        <div className="visual-hero">
          <div className="frame-retrato">
            <img src={perfil} alt="Foto de perfil de Felipe Santana Lopes" />
          </div>
          <div className="rotulo-retrato">
            <span>Felipe Santana</span>
            <strong>Desenvolvedor</strong>
          </div>
          <div className={`chip-chip um ${animando ? 'chip-saindo' : 'chip-entrando'}`}>
            <span>&lt;/&gt;</span>{habilidadeUm}
          </div>
          <div className={`chip-chip dois ${animando ? 'chip-saindo' : 'chip-entrando'}`}>
            <span>&lt;/&gt;</span>{habilidadeDois}
          </div>
        </div>
      </section>

      <section className="secao sobre" id="sobre">
        <div className="grade-sobre">
          <div className="copia-sobre">
            <span className="rotulo-secao">{TEXTOS.sobre.sobrelabel}</span>
            <h2>
              {TEXTOS.sobre.titulo.antes}
              <span>{TEXTOS.sobre.titulo.destaque}</span>
              {TEXTOS.sobre.titulo.depois}
            </h2>
            <p className="destaque">
              {TEXTOS.sobre.lead}
            </p>
            <p>
              {TEXTOS.sobre.paragrafo1}
            </p>
            <p>
              {TEXTOS.sobre.paragrafo2}
            </p>
            <p>
              {TEXTOS.sobre.paragrafo3}
            </p>

            <div className="estatisticas-sobre">
              <div>
                <strong>{TEXTOS.sobre.statsAnos}</strong>
                <span>{TEXTOS.sobre.labelAnos}</span>
              </div>
              <div>
                <strong>{TEXTOS.sobre.statsProjetos}</strong>
                <span>{TEXTOS.sobre.labelProjetos}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Sobre
