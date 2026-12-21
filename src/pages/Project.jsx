import { useState } from 'react'
import Lightbox from '../components/Lightbox'
import '../pages/style/Project.css'

import lari1 from '../assets/img_project/lari/Captura de tela de 2026-08-04 11-16-39.png'
import lari2 from '../assets/img_project/lari/Captura de tela de 2026-08-04 11-16-53.png'
import lari3 from '../assets/img_project/lari/Captura de tela de 2026-08-04 11-17-19.png'
import lari4 from '../assets/img_project/lari/Captura de tela de 2026-08-04 11-17-29.png'
import lariAdmDashboard from '../assets/img_project/lari/adm_dashboard.png'
import lariAdmCadastro from '../assets/img_project/lari/adm_cadastro.png'
import lariAdmLista from '../assets/img_project/lari/adm_lista.png'

import renata1 from '../assets/img_project/renata/Captura de tela de 2026-08-04 11-26-59.png'
import renata2 from '../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-09.png'
import renata3 from '../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-15.png'
import renata4 from '../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-21.png'

import calc1 from '../assets/img_project/calc_/Captura de tela de 2026-08-04 11-19-31.png'
import calc2 from '../assets/img_project/calc_/Captura de tela de 2026-08-04 11-19-45.png'

import form1 from '../assets/form/Captura de tela de 2026-08-04 11-21-45.png'
import form2 from '../assets/form/Captura de tela de 2026-08-04 11-22-15.png'
import form3 from '../assets/form/Captura de tela de 2026-08-04 11-22-25.png'

import dindin1 from '../assets/img_project/dindin/Captura de tela de 2026-08-04 11-24-45.png'
import dindin2 from '../assets/img_project/dindin/Captura de tela de 2026-08-04 11-24-53.png'
import dindin3 from '../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-06.png'
import dindin4 from '../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-20.png'
import dindin5 from '../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-44.png'

import iphone1 from '../assets/img_project/iphone/Captura de tela de 2026-08-04 11-26-12.png'
import iphone2 from '../assets/img_project/iphone/Captura de tela de 2026-08-04 11-26-22.png'

import dw2_1 from '../assets/img_project/Dw2/Captura_de_tela_20261128_211854.png'
import dw2_2 from '../assets/img_project/Dw2/Captura_de_tela_20261128_211906.png'
import dw2_3 from '../assets/img_project/Dw2/Captura_de_tela_20261128_211945.png'
import dw2_4 from '../assets/img_project/Dw2/Captura_de_tela_20261128_211957.png'
import dw2_5 from '../assets/img_project/Dw2/Captura_de_tela_20261128_212007.png'
import dw2_6 from '../assets/img_project/Dw2/Captura_de_tela_20261128_212110.png'
import dw2_7 from '../assets/img_project/Dw2/Captura_de_tela_20261128_212119.png'
import dw2_8 from '../assets/img_project/Dw2/Captura_de_tela_20261128_212126.png'
import dw2_9 from '../assets/img_project/Dw2/Captura_de_tela_20261128_212131.png'

import quizz from '../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-20.png'
import quizz1 from '../assets/img_project/quizz/Captura de tela de 2026-08-24 15-30-15.png'
import quizz2 from '../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-43.png'
import quizz3 from '../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-36.png'

import amoraBanhoEtosa from '../assets/img_project/Amorabanhoetosa/login.png'
import amoraBanhoEtosa1 from '../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154331.png'
import amoraBanhoEtosa2 from '../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154355.png'
import amoraBanhoEtosa3 from '../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_155031.png'
import amoraBanhoEtosa5 from '../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_160107.png'
import amoraBanhoEtosa4 from '../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154438.png'

import Url from '../assets/url.png'

import veranto1 from '../assets/img_project/veranto/Captura_de_tela_20261221_142135.png'
import veranto2 from '../assets/img_project/veranto/Captura_de_tela_20261221_142150.png'
import veranto3 from '../assets/img_project/veranto/Captura_de_tela_20261221_142215.png'
import veranto4 from '../assets/img_project/veranto/Captura_de_tela_20261221_142233.png'
import veranto5 from '../assets/img_project/veranto/Captura_de_tela_20261221_142249.png'
import veranto6 from '../assets/img_project/veranto/Captura_de_tela_20261221_142311.png'
import veranto7 from '../assets/img_project/veranto/Captura_de_tela_20261221_142335.png'
import veranto8 from '../assets/img_project/veranto/Captura_de_tela_20261221_142352.png'
import veranto9 from '../assets/img_project/veranto/Captura_de_tela_20261221_142413.png'
import veranto10 from '../assets/img_project/veranto/Captura_de_tela_20261221_142434.png'

const PROJECTS = [
  {
    name: 'veranto — Paisagismo Visual (PWA)',
    description: 'Plataforma web de paisagismo que permite criar projetos visuais a partir de fotografias reais de jardins, quintais, fachadas e varandas. Editor interativo no qual o usuário adiciona, arrasta, redimensiona, gira, duplica e exclui plantas e elementos decorativos sobre a foto. Desenvolvido como PWA instalável, com edição offline, salvamento automático em IndexedDB, sincronização na nuvem com Supabase e exportação da composição como imagem PNG.',
    language: 'React 19 | TypeScript | Vite | React Konva | Zustand | Supabase | PWA',
    html_url: 'https://github.com/7lipe7/portifolio_felipe',
    images: [veranto1, veranto2, veranto3, veranto4, veranto5, veranto6, veranto7, veranto8, veranto9, veranto10],
  },
  {
    name: 'Lari Amigurumi — Sistema Full Stack',
    description: 'Aplicação web Full Stack desenvolvida para gerenciamento de uma loja de amigurumis, com catálogo público e painel administrativo. Permite cadastrar, editar e listar produtos, realizar upload de imagens, gerenciar produtos em destaque, acompanhar estoque e administrar encomendas por status. Utiliza Supabase para autenticação, banco de dados PostgreSQL e armazenamento de imagens. Implementa controle de acesso por perfil, políticas de segurança RLS, proteção CSRF, Content Security Policy (CSP), sanitização de dados, rate limiting e registro seguro de eventos para auditoria. Interface responsiva e aplicação publicada em produção.',
    language: 'React 18 | JavaScript | Supabase | PostgreSQL | Vite',
    html_url: 'https://lariamigurumi.com',
    images: [lari1, lari2, lariAdmDashboard, lariAdmCadastro, lariAdmLista, lari3, lari4],
  },
  {
    name: 'Amora Banho e Tosa — Sistema de Gestão',
    description: 'Sistema web Full Stack desenvolvido como Projeto Integrador da FATEC para gerenciamento de um pet shop. Permite administrar clientes, pets, serviços e agendamentos, acompanhar o status dos atendimentos e consultar o histórico de alterações. Desenvolvido em PHP com arquitetura MVC, MySQL e PDO, utilizando JavaScript para interações dinâmicas na interface. Implementa autenticação por sessão, proteção CSRF, controle de tentativas de login contra ataques de força bruta e gerenciamento seguro de sessões. Ambiente de desenvolvimento containerizado com Docker.',
    language: 'PHP 8.4 | MySQL 8.4 | JavaScript | HTML5 | CSS3 | Docker',
    html_url: 'https://github.com/7lipe7/PI_2_semestre',
    images: [amoraBanhoEtosa, amoraBanhoEtosa1, amoraBanhoEtosa2, amoraBanhoEtosa3, amoraBanhoEtosa4, amoraBanhoEtosa5],
  },
  {
    name: 'Imobiliária Simplificada',
    description: 'Sistema web desenvolvido como projeto acadêmico da disciplina DW2, voltado ao gerenciamento e à consulta de imóveis disponíveis para venda e aluguel. A aplicação permite cadastrar, consultar, editar e excluir imóveis, gerenciar imagens e pesquisar propriedades utilizando filtros por localização, finalidade, tipo, quantidade de quartos e faixa de preço.',
    language: 'PHP 8.3 | MySQL 8.0 | HTML5 | CSS3 | JavaScript | Bootstrap 5.3 | Docker',
    html_url: 'https://github.com/7lipe7/imobiliaria-simplificada',
    images: [dw2_1, dw2_2, dw2_3, dw2_4, dw2_5, dw2_6, dw2_7, dw2_8, dw2_9],
  },
  {
    name: 'DinDin – Gestão Financeira',
    description: 'Aplicação web Full Stack para gerenciamento financeiro pessoal, com front-end e back-end separados. Permite registrar despesas e receitas, visualizar gráficos de gastos e manter o controle das finanças. Autenticação de usuários com JWT, criação e consumo de APIs REST e persistência de dados com Supabase, publicada em ambiente de produção.',
    language: 'React | Node.js | Supabase',
    html_url: 'https://dindin-one.vercel.app/',
    images: [dindin1, dindin2, dindin3, dindin4, dindin5],
  },
  {
    name: 'URL Shortener',
    description: 'API REST para encurtamento de URLs, construída com foco em backend, boas práticas e arquitetura escalável. O sistema recebe uma URL longa, gera um código único e a disponibiliza como um link curto que redireciona (HTTP 302) para o endereço original, contabilizando os acessos.',
    language: 'Docker | Node.js | Supabase',
    html_url: 'https://url-shortener-brown.vercel.app/',
    images: [Url],
  },
  {
    name: 'Renata Bordados',
    description: 'Projeto voltado para divulgação de trabalhos de bordado artesanal, com layout elegante e responsivo. Desenvolvido com foco em experiência do usuário, permitindo apresentar produtos de forma clara e profissional.',
    language: 'HTML | CSS | JS',
    html_url: 'https://7lipe7.github.io/renata_bordados/',
    images: [renata1, renata2, renata3, renata4],
  },
  {
    name: 'Quiz em React',
    description: 'Aplicação de quiz interativo desenvolvida com React, utilizando componentização, Context API e gerenciamento de estado. O projeto possui seleção de categorias, perguntas e alternativas dinâmicas, sistema de pontuação e tela de resultado.',
    language: 'React | JavaScript | Vite | CSS',
    html_url: 'https://quizz-react-psi.vercel.app/',
    images: [quizz, quizz3, quizz2, quizz1],
  },
  {
    name: 'Calc IMC',
    description: 'Calculadora de IMC (Índice de Massa Corporal) desenvolvida com HTML, CSS e JavaScript. Permite aos usuários calcular seu IMC com base em altura e peso, fornecendo uma avaliação rápida da saúde.',
    language: 'HTML | CSS | JS',
    html_url: 'https://calc-imc-gamma-six.vercel.app/',
    images: [calc1, calc2],
  },
  {
    name: 'Formulário Multi-etapas',
    description: 'Formulário de múltiplas etapas desenvolvido com React, permitindo aos usuários preencher informações em etapas sequenciais. O projeto demonstra habilidades em gerenciamento de estado e navegação entre diferentes seções do formulário.',
    language: 'React | JavaScript',
    html_url: 'https://form-multstep.vercel.app/',
    images: [form1, form2, form3],
  },
  {
    name: 'iPhone 13 – Página de Vendas',
    description: 'Página de vendas do iPhone 13 desenvolvida com HTML, CSS e JavaScript. Permite aos usuários explorar os recursos e especificações do dispositivo, além de facilitar o processo de compra.',
    language: 'HTML | CSS | JS',
    html_url: 'https://7lipe7.github.io/iphone/',
    images: [iphone1, iphone2],
  },
]

const FEATURED_PROJECT_NAMES = new Set([
  'Lari Amigurumi — Sistema Full Stack',
  'Amora Banho e Tosa — Sistema de Gestão',
  'veranto — Paisagismo Visual (PWA)',
  'Imobiliária Simplificada',
  'DinDin – Gestão Financeira',
  'Renata Bordados',
  
])

const Repos = () => {
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [lightbox, setLightbox] = useState(null)

  const openLightbox = (images, index) => setLightbox({ images, index })
  const closeLightbox = () => setLightbox(null)
  const goPrev = () =>
    setLightbox((prev) =>
      prev
        ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
        : null
    )
  const goNext = () =>
    setLightbox((prev) =>
      prev
        ? { ...prev, index: (prev.index + 1) % prev.images.length }
        : null
    )

  const visibleProjects = showAllProjects
    ? PROJECTS
    : PROJECTS.filter((project) => FEATURED_PROJECT_NAMES.has(project.name))

  return (
    <section className="projects" id="projetos">
      <div className="section">
        <span className="section-label">Trabalhos</span>

        <div className="section-heading">
          <div>
            <h2>Meus <span>Projetos</span></h2>
          </div>
          <button
            type="button"
            className="projects-toggle"
            aria-expanded={showAllProjects}
            aria-controls="project-grid"
            onClick={() => setShowAllProjects((s) => !s)}
          >
            {showAllProjects ? 'Ver menos projetos' : 'Ver mais projetos'}
          </button>
        </div>

        <div className="project-grid" id="project-grid">
          {visibleProjects.map((project, index) => (
            <div className="project-card" key={project.name}>
              <div className="project-image">
                <div className="browser-bar">
                  <i />
                  <i />
                  <i />
                  <span>{project.name}</span>
                </div>
                {project.images && project.images.length > 0 && (
                  <img
                    src={project.images[0]}
                    alt={`${project.name} - capa`}
                    loading="lazy"
                    onClick={() => openLightbox(project.images, 0)}
                    className="project-img-zoom"
                  />
                )}
                <button
                  type="button"
                  className="open-project"
                  aria-label="Abrir projeto"
                  onClick={() => window.open(project.html_url, '_blank', 'noopener,noreferrer')}
                >
                  ir 
                </button>
              </div>

              <div className="project-info">
                <div className="project-number">{index + 1}</div>
                <div>
                  <div className="project-type">{project.language}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="stack">
                    {project.language.split(' | ').map((tech, i) => (
                      <span key={i}>{tech}</span>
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
          isOpen
          images={lightbox.images}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  )
}

export default Repos
