import React, { useEffect, useRef, useState } from 'react'
import Typed from 'typed.js'
import perfil from '../assets/pessoal.jpg'
import gitHub from '../assets/icons8-github-96.png'
import linkedin from '../assets/icons8-linkedin-96.png'
import '../pages/style/Sobre.css'


const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const skillsRotativo = ['React', 'Node.js', 'PHP', 'TypeScript', 'JavaScript', 'MySQL', 'Git', 'Docker']

const Sobre = () => {
  const typedRef = useRef(null)
  const [skillOne, setSkillOne] = useState(skillsRotativo[0])
  const [skillTwo, setSkillTwo] = useState(skillsRotativo[1])
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [

        // Engenharia de software e resolução de problemas
        'Depuração e análise de código',
        'Identificação e correção de bugs',
        'Investigação e resolução de problemas técnicos',
        'Análise e otimização de código',
        'Escrevendo código organizado e reutilizável',
        'Aplicando boas práticas de programação',

        // Identidade profissional
        'Desenvolvedor Web em formação',
        'Estudante de Desenvolvimento de Software',
        'Desenvolvimento Full Stack',
        'FATEC | Desenvolvimento de Software Multiplataforma',

        // Linguagens de programação
        'Desenvolvimento com JavaScript',
        'Desenvolvimento com TypeScript',
        'Desenvolvimento com PHP',
        'Programação em C',
        'Programação em Java',
        'Desenvolvimento com Python',
        'Consultas e manipulação de dados com SQL',

        // Desenvolvimento Web
        'Desenvolvimento Front-end com React',
        'Desenvolvimento Back-end com Node.js',
        'Construção de aplicações web Full Stack',
        'Desenvolvimento e integração de APIs REST',
        'Criação de interfaces responsivas',
        'Integração de aplicações com Supabase',

        // Banco de dados e ferramentas
        'Modelagem e gerenciamento de bancos de dados',
        'Trabalhando com MySQL e PostgreSQL',
        'Versionamento de código com Git e GitHub',
        'Containerização de aplicações com Docker',
        'Desenvolvimento em ambientes Linux',



        // Desenvolvimento profissional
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

    const interval = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setSkillOne(prev => {
          const i = skillsRotativo.indexOf(prev)
          return skillsRotativo[(i + 1) % skillsRotativo.length]
        })
        setSkillTwo(prev => {
          const i = skillsRotativo.indexOf(prev)
          return skillsRotativo[(i + 2) % skillsRotativo.length]
        })
        setAnimating(false)
      }, 500)
    }, 3000)

    return () => {
      typed.destroy()
      clearInterval(interval)
    }
  }, [])

  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-glow" />

        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            Disponível para projetos
          </div>

          <h1>
            Olá, eu sou <em>Felipe Santana</em><br />
            Desenvolvedor Web <em>Full Stack </em>
          </h1>

          <div className="rotating-copy text-reveal">
            <em ref={typedRef} />
          </div>

          <p className="text-reveal">
            Desenvolvedor web em formação, com foco em React, TypeScript,
            Node.js e PHP. Desenvolvo aplicações Full Stack, integrando
            interfaces, APIs REST e bancos de dados, com atenção à segurança,
            organização e experiência do usuário.
          </p>

          <div className="hero-actions">
            <button className="button button-primary" onClick={() => scrollToSection('projetos')}>
              Ver projetos
            </button>
            <button className="button button-secondary" onClick={() => scrollToSection('contato')}>
              Entrar em contato
            </button>
          </div>

          <div className="hero-socials">

            <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src={gitHub} alt="GitHub" className="social-github-hero" loading="lazy" />
            </a>
            <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src={linkedin} alt="LinkedIn" className="social-linkedin-hero" loading="lazy" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img src={perfil} alt="Foto de perfil de Felipe Santana Lopes" />
          </div>
          <div className="portrait-label">
            <span>Felipe Santana</span>
            <strong>Desenvolvedor</strong>
          </div>
          <div className={`code-chip chip-one ${animating ? 'chip-fade-out' : 'chip-fade-in'}`}>
            <span>&lt;/&gt;</span>{skillOne}
          </div>
          <div className={`code-chip chip-two ${animating ? 'chip-fade-out' : 'chip-fade-in'}`}>
            <span>&lt;/&gt;</span>{skillTwo}
          </div>
        </div>
      </section>

      <section className="section about" id="sobre">
        <div className="about-grid">
          <div className="about-copy">
            <span className="section-label">Sobre mim</span>
            <h2>
              Construo experiências <span>digitais</span> que funcionam
            </h2>
            <p className="lead">
              Sou desenvolvedor web em formação, estudante de Desenvolvimento de
              Software Multiplataforma na FATEC e técnico em Desenvolvimento de
              Sistemas pela ETEC.
            </p>
            <p>
              Tenho experiência prática no desenvolvimento de aplicações Full
              Stack, trabalhando com React, TypeScript, Node.js, PHP e bancos de
              dados relacionais.
            </p>
            <p>
              Gosto de desenvolver soluções bem estruturadas, aplicando boas
              práticas de programação, segurança e organização de código.
            </p>
            <p>
              Ao longo dos meus projetos, desenvolvi funcionalidades como
              autenticação de usuários, integração com APIs REST e gerenciamento
              de dados, buscando soluções seguras, eficientes e bem estruturadas.
            </p>

            <div className="about-stats">
              <div>
                <strong>3+</strong>
                <span>Anos estudando</span>
              </div>
              <div>
                <strong>10+</strong>
                <span>Projetos entregues</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Sobre
