import React, { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import perfil from '../assets/pessoal.jpg'
import gitHub from '../assets/icons8-github-96.png'
import linkedin from '../assets/icons8-linkedin-96.png'
import cvFile from '../assets/Currículo Felipe Santana.pdf'

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const Sobre = () => {
  const typedRef = useRef(null)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        'Desenvolvedor Web & UX Design',
        'Desenvolvedor Front-end React',
        'Desenvolvedor Full Stack',
        'Desenvolvedor JavaScript',
        'Desenvolvedor TypeScript',
        'Criando interfaces modernas',
        'Construindo aplicações web escaláveis',
        'Apaixonado por tecnologia',
        'Transformando ideias em soluções digitais',
        'Estudante de Desenvolvimento de Software',
        'React | Node.js | PHP',
        'Explorando novas tecnologias',
        'Focado em experiências digitais',
        'Desenvolvendo projetos inovadores',
      ],
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    })

    return () => {
      typed.destroy()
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
            desenvolvedor <em>web &amp; UX</em>
          </h1>

          <div className="rotating-copy text-reveal">
            <em ref={typedRef} />
          </div>

          <p className="text-reveal">
            Desenvolvo interfaces digitais modernas e escaláveis, com foco em
            experiência do usuário e código limpo. Apaixonado por tecnologia e
            em transformar ideias em produtos que geram valor real.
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
            <span>siga</span>
            <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src={gitHub} alt="GitHub" style={{ width: 38, height: 38 , background:"black" , borderRadius:50}} />
            </a>
            <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src={linkedin} alt="LinkedIn" style={{ width: 38, height: 38 , background:"#0c66c2" , borderRadius:30 }} />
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
          <div className="code-chip chip-one">
            <span>&lt;/&gt;</span>React
          </div>
          <div className="code-chip chip-two">
            <span>&lt;/&gt;</span>Node.js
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
              Sou desenvolvedor web em formação, com foco em React para front-end
              e Node.js/PHP para back-end. Gosto de construir aplicações
              organizadas, escaláveis e de fácil manutenção.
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

          <div className="about-visual">
            <div className="social-info" style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 30 }}>
              <div className="box">
                <p>LinkedIn</p>
                <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer">
                  <button type="button" className="contact">
                    <img src={linkedin} alt="LinkedIn" style={{ width: 30, height: 30 }} />
                  </button>
                </a>
              </div>
              <div className="box">
                <p>GitHub</p>
                <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer">
                  <button type="button" className="contact">
                    <img src={gitHub} alt="GitHub" style={{ width: 30, height: 30 }} />
                  </button>
                </a>
              </div>
            </div>
            <a href={cvFile} download className="button button-primary" style={{ marginTop: 30, width: 'fit-content' }}>
              Baixar currículo
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Sobre
