import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

import githubIcon from '../assets/icons8-github-96.png'
import linkedinIcon from '../assets/icons8-linkedin-96.png'
import '../pages/style/footer.css'

const Footer = () => {
  const formRef = useRef()
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const sendEmail = (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus({ type: '', message: '' })

    emailjs
      .sendForm(
        'service_7fzmzam',
        'template_r7ftzq7',
        formRef.current,
        't3xpFHcUaFXwPjm3Z'
      )
      .then(
        (result) => {
          console.log('EmailJS sucesso:', result.text)
          setStatus({
            type: 'success',
            message: 'Mensagem enviada com sucesso! Respondo em até 24h...',
          })
          formRef.current.reset()
        },
        (error) => {
          console.error('Erro detalhado EmailJS:', error)
          if (error.status === 400) {
            setStatus({
              type: 'error',
              message: 'Erro de configuração do serviço de email. Verifique as credenciais no EmailJS.',
            })
          } else {
            setStatus({
              type: 'error',
              message: 'Ocorreu um erro ao enviar. Tenta novamente mais tarde.',
            })
          }
        }
      )
      .finally(() => setLoading(false))
  }

  return (
    <>
      <section className="contact" id="contato">
        <div className="contact-inner">
          <span className="eyebrow light">
            <span /> Entre em contato
          </span>

          <h2>
            Vamos <em>conversar</em>
          </h2>

          <p>
            Estou aberto a novos projetos, parcerias e oportunidades. Manda uma
            mensagem — respondo em até 24h.
          </p>

          <button className="contact-button" onClick={() => document.getElementById('form-contato')?.scrollIntoView({ behavior: 'smooth' })}>
            Enviar mensagem
          </button>
        </div>
      </section>

      <section className="contact-form-section" id="form-contato">
        <div className="contact-form-inner">
          <span className="eyebrow light">
            <span /> Formulário
          </span>
          <h2>Envie uma mensagem</h2>

          <form ref={formRef} onSubmit={sendEmail} className="contact-form">
            <div className="form-group">
              <label htmlFor="user_name">Nome</label>
              <input
                type="text"
                id="user_name"
                name="user_name"
                placeholder="Seu nome"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="user_email">E-mail</label>
              <input
                type="email"
                id="user_email"
                name="user_email"
                placeholder="seu@email.com"
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensagem</label>
              <textarea
                id="message"
                name="message"
                placeholder="Conte-me sobre seu projeto..."
                required
                rows={5}
                className="form-textarea"
              />
            </div>

            <button
              type="submit"
              className="contact-button submit-btn"
              disabled={loading}
            >
              {loading ? 'Enviando...' : 'Enviar mensagem'}
            </button>

            {status.message && (
              <div
                className={`form-status ${status.type === 'success' ? 'form-status-success' : 'form-status-error'}`}
              >
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <p className="footer-copy">
              © 2026 Felipe Santana Lopes. Desenvolvido com 💚 e Manrope.
            </p>
            <div className="footer-social">
              <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" title="GitHub" className="footer-social-link">
                <img src={githubIcon} alt="GitHub" className="footer-social-img" />
              </a>
              <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" title="LinkedIn" className="footer-social-link">
                <img src={linkedinIcon} alt="LinkedIn" className="footer-social-img" />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-link-group">
              <span className="footer-link-title">Navegação</span>
              <a href="#inicio">Início</a>
              <a href="#sobre">Sobre</a>
              <a href="#habilidades">Habilidades</a>
              <a href="#projetos">Projetos</a>
            </div>
            <div className="footer-link-group">
              <span className="footer-link-title">Contato</span>
              <a href="mailto:felipe@example.com">E-mail</a>
              <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer
