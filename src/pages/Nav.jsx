import React, { useState, useEffect } from 'react'
import '../pages/style/Nav.css'
import cvFile from '../assets/Currículo Felipe Santana.pdf'

import { TEXTOS } from '../dados/textos.jsx'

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
    <header className={`cabecalho-site ${rolado ? 'rolado' : ''}`}>
      <div className="marca">
        {TEXTOS.marca.primeiroNome}<span>{TEXTOS.marca.sobrenome}</span>
      </div>

      <nav className={`menu-navegacao ${menuAberto ? 'menu-aberto' : ''}`}>
        <a href="#sobre" onClick={() => tratarCliqueNav('sobre')}>{TEXTOS.nav.sobre}</a>
        <a href="#habilidades" onClick={() => tratarCliqueNav('habilidades')}>{TEXTOS.nav.habilidades}</a>
        <a href="#projetos" onClick={() => tratarCliqueNav('projetos')}>{TEXTOS.nav.projetos}</a>
        <a href="#contato" onClick={() => tratarCliqueNav('contato')}>{TEXTOS.nav.contato}</a>
        <a href={cvFile} download className="nav-curriculo">{TEXTOS.nav.baixarCurriculo}</a>
      </nav>

      <div className="cta-cabecalho" onClick={() => rolarParaSecao('contato')}>
        {TEXTOS.nav.cta}
      </div>

      <button
        className="botao-menu"
        onClick={alternarMenu}
        aria-label={TEXTOS.nav.abrirMenu}
        aria-expanded={menuAberto}
      >
        <span className="linha-menu linha-menu-topo" />
        <span className="linha-menu" />
      </button>
    </header>
  )
}

export default Nav
