import React, { useState, useEffect } from 'react'
import '../pages/style/Nav.css'
import cvFile from '../assets/Currículo Felipe Santana.pdf'

const scrollToSection = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavClick = (id) => {
    scrollToSection(id)
    setIsMenuOpen(false)
  }

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="brand">
        felipe<span>Santana</span>
      </div>

      <nav className={`nav-menu ${isMenuOpen ? 'nav-open' : ''}`}>
        <a href="#sobre" onClick={() => handleNavClick('sobre')}>Sobre</a>
        <a href="#habilidades" onClick={() => handleNavClick('habilidades')}>Habilidades</a>
        <a href="#projetos" onClick={() => handleNavClick('projetos')}>Projetos</a>
        <a href="#contato" onClick={() => handleNavClick('contato')}>Contato</a>
        <a href={cvFile} download className="nav-cv">Baixar currículo</a>

      </nav>

      <div className="header-cta" onClick={() => scrollToSection('contato')}>
        Fale comigo
      </div>

      <button
        className="menu-button"
        onClick={toggleMenu}
        aria-label="Abrir menu"
        aria-expanded={isMenuOpen}
      >
        <span className="menu-line menu-line-top" />
        <span className="menu-line" />
      </button>
    </header>
  )
}

export default Nav
