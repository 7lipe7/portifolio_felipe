import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

import githubIcon from '../assets/icons8-github-96.png'
import linkedinIcon from '../assets/icons8-linkedin-96.png'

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

      <footer>
        <p>
          © 2026 Felipe Santana Lopes. Desenvolvido com 💚 e Manrope.
        </p>

        <div>
          <a href="https://github.com/7lipe7" target="_blank" rel="noopener noreferrer" title="GitHub">
            <img src={githubIcon} alt="GitHub" style={{ width: 20, height: 20, filter: 'invert(1)' }} />
          </a>
          <a href="https://www.linkedin.com/in/felipe-santana-lopes-76ba77244/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <img src={linkedinIcon} alt="LinkedIn" style={{ width: 20, height: 20, filter: 'invert(1)' }} />
          </a>
        </div>
      </footer>

      <section className="contact-form-section" id="form-contato" style={{ padding: '60px 24px 100px', maxWidth: '1192px', margin: '0 auto' }}>
        <div className="contact-inner" style={{ padding: '60px 8%', textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
          <span className="eyebrow light">
            <span /> Formulário
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: 20 }}>Envie uma mensagem</h2>

          <form ref={formRef} onSubmit={sendEmail} className="contact-form" style={{ display: 'flex', flexDirection: 'column', gap: 16, textAlign: 'left' }}>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="user_name" style={{ fontWeight: 600, fontSize: 14, color: '#43513f' }}>Nome</label>
              <input
                type="text"
                id="user_name"
                name="user_name"
                placeholder="Seu nome"
                required
                style={{ width: '100%', padding: '12px 16px', border: `1px solid rgba(23,32,25,0.28)`, borderRadius: 6, fontFamily: 'inherit', fontSize: 15, background: '#fff' }}
              />
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="user_email" style={{ fontWeight: 600, fontSize: 14, color: '#43513f' }}>E-mail</label>
              <input
                type="email"
                id="user_email"
                name="user_email"
                placeholder="seu@email.com"
                required
                style={{ width: '100%', padding: '12px 16px', border: `1px solid rgba(23,32,25,0.28)`, borderRadius: 6, fontFamily: 'inherit', fontSize: 15, background: '#fff' }}
              />
            </div>

            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="message" style={{ fontWeight: 600, fontSize: 14, color: '#43513f' }}>Mensagem</label>
              <textarea
                id="message"
                name="message"
                placeholder="Conte-me sobre seu projeto..."
                required
                rows={5}
                style={{ width: '100%', padding: '12px 16px', border: `1px solid rgba(23,32,25,0.28)`, borderRadius: 6, fontFamily: 'inherit', fontSize: 15, background: '#fff', resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              className="contact-button"
              disabled={loading}
              style={{ alignSelf: 'flex-start', padding: '14px 32px' }}
            >
              {loading ? 'Enviando...' : 'Enviar mensagem'}
            </button>

            {status.message && (
              <div
                className={`form-status ${status.type}`}
                style={{
                  marginTop: 10,
                  padding: 12,
                  borderRadius: 6,
                  fontSize: 14,
                  background: status.type === 'success' ? 'rgba(102,128,32,0.1)' : 'rgba(23,32,25,0.1)',
                  color: status.type === 'success' ? '#668020' : '#172019',
                  border: `1px solid ${status.type === 'success' ? '#668020' : '#172019'}`,
                }}
              >
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  )
}

export default Footer
