import React, { useState, useEffect } from 'react'
import '../pages/style/Nav.css'
import cvFile from '../assets/Currículo Felipe Santana.pdf'

import { TEXTOS } from '../dados/textos.js'

const rolarParaSecao = (id) => {
  const elemento = document.getElementById(id)
  if (elemento) {
    elemento.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const Nav = () => {
  const [menuAberto, setMenuAberto] = useState(false)
  const [rolado, setRolado] = useState(false)

  useEffect(() => {
    const manipularRolagem = () => {
      setRolado(window.scrollY > 20)
    }
    window.addEventListener('scroll', manipularRolagem)
    return () => window.removeEventListener('scroll', manipularRolagem)
  }, [])

  const alternarMenu = () => {
    setMenuAberto(!menuAberto)
  }

  const tratarCliqueNav = (id) => {
    rolarParaSecao(id)
    setMenuAberto(false)
  }

  return (
    <header className={`site-header ${rolado ? 'is-scrolled' : ''}`}>
      <div className="brand">
        {TEXTOS.marca.primeiroNome}<span>{TEXTOS.marca.sobrenome}</span>
      </div>

      <nav className={`nav-menu ${menuAberto ? 'nav-open' : ''}`}>
        <a href="#sobre" onClick={() => tratarCliqueNav('sobre')}>{TEXTOS.nav.sobre}</a>
        <a href="#habilidades" onClick={() => tratarCliqueNav('habilidades')}>{TEXTOS.nav.habilidades}</a>
        <a href="#projetos" onClick={() => tratarCliqueNav('projetos')}>{TEXTOS.nav.projetos}</a>
        <a href="#contato" onClick={() => tratarCliqueNav('contato')}>{TEXTOS.nav.contato}</a>
        <a href={cvFile} download className="nav-cv">{TEXTOS.nav.baixarCurriculo}</a>
      </nav>

      <div className="header-cta" onClick={() => rolarParaSecao('contato')}>
        {TEXTOS.nav.cta}
      </div>

      <button
        className="menu-button"
        onClick={alternarMenu}
        aria-label={TEXTOS.nav.abrirMenu}
        aria-expanded={menuAberto}
      >
        <span className="menu-line menu-line-top" />
        <span className="menu-line" />
      </button>
    </header>
  )
}

export default Nav
