
import { useState } from "react";
import "./style/Project.css";
import Lightbox from "../components/Lightbox";

import lari1 from "../assets/img_project/lari/Captura de tela de 2026-08-04 11-16-39.png";
import lari2 from "../assets/img_project/lari/Captura de tela de 2026-08-04 11-16-53.png";
import lari3 from "../assets/img_project/lari/Captura de tela de 2026-08-04 11-17-19.png";
import lari4 from "../assets/img_project/lari/Captura de tela de 2026-08-04 11-17-29.png";

import lariAdmDashboard from "../assets/img_project/lari/adm_dashboard.png";
import lariAdmCadastro from "../assets/img_project/lari/adm_cadastro.png";
import lariAdmLista from "../assets/img_project/lari/adm_lista.png";

import renata1 from "../assets/img_project/renata/Captura de tela de 2026-08-04 11-26-59.png";
import renata2 from "../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-09.png";
import renata3 from "../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-15.png";
import renata4 from "../assets/img_project/renata/Captura de tela de 2026-08-04 11-27-21.png";

import calc1 from "../assets/img_project/calc_/Captura de tela de 2026-08-04 11-19-31.png";
import calc2 from "../assets/img_project/calc_/Captura de tela de 2026-08-04 11-19-45.png";

import form1 from "../assets/form/Captura de tela de 2026-08-04 11-21-45.png";
import form2 from "../assets/form/Captura de tela de 2026-08-04 11-22-15.png";
import form3 from "../assets/form/Captura de tela de 2026-08-04 11-22-25.png";

import dindin1 from "../assets/img_project/dindin/Captura de tela de 2026-08-04 11-24-45.png";
import dindin2 from "../assets/img_project/dindin/Captura de tela de 2026-08-04 11-24-53.png";
import dindin3 from "../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-06.png";
import dindin4 from "../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-20.png";
import dindin5 from "../assets/img_project/dindin/Captura de tela de 2026-08-04 11-25-44.png";

import iphone1 from "../assets/img_project/iphone/Captura de tela de 2026-08-04 11-26-12.png";
import iphone2 from "../assets/img_project/iphone/Captura de tela de 2026-08-04 11-26-22.png";

import dw2_1 from "../assets/img_project/Dw2/Captura_de_tela_20261128_211854.png";
import dw2_2 from "../assets/img_project/Dw2/Captura_de_tela_20261128_211906.png";
import dw2_3 from "../assets/img_project/Dw2/Captura_de_tela_20261128_211945.png";
import dw2_4 from "../assets/img_project/Dw2/Captura_de_tela_20261128_211957.png";
import dw2_5 from "../assets/img_project/Dw2/Captura_de_tela_20261128_212007.png";
import dw2_6 from "../assets/img_project/Dw2/Captura_de_tela_20261128_212110.png";
import dw2_7 from "../assets/img_project/Dw2/Captura_de_tela_20261128_212119.png";
import dw2_8 from "../assets/img_project/Dw2/Captura_de_tela_20261128_212126.png";
import dw2_9 from "../assets/img_project/Dw2/Captura_de_tela_20261128_212131.png";

import quizz from "../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-20.png";
import quizz1 from "../assets/img_project/quizz/Captura de tela de 2026-08-24 15-30-15.png";
import quizz2 from "../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-43.png";
import quizz3 from "../assets/img_project/quizz/Captura de tela de 2026-08-24 15-28-36.png";

import amoraBanhoEtosa from "../assets/img_project/Amorabanhoetosa/login.png";
import amoraBanhoEtosa1 from "../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154331.png";
import amoraBanhoEtosa2 from "../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154355.png";
import amoraBanhoEtosa3 from "../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_155031.png";
import amoraBanhoEtosa5 from "../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_160107.png";
import amoraBanhoEtosa4 from "../assets/img_project/Amorabanhoetosa/Captura_de_tela_20261106_154438.png";





import Url from "../assets/url.png"

const PROJECTS = [
  {

    name: "Lari Amigurumi — Sistema Full Stack",
    description: "Aplicação web Full Stack desenvolvida para gerenciamento de uma loja de amigurumis, com catálogo público e painel administrativo. Permite cadastrar, editar e listar produtos, realizar upload de imagens, gerenciar produtos em destaque, acompanhar estoque e administrar encomendas por status. Utiliza Supabase para autenticação, banco de dados PostgreSQL e armazenamento de imagens. Implementa controle de acesso por perfil, políticas de segurança RLS, proteção CSRF, Content Security Policy (CSP), sanitização de dados, rate limiting e registro seguro de eventos para auditoria. Interface responsiva e aplicação publicada em produção.",
    language: "React 18 | JavaScript | Supabase | PostgreSQL | Vite",
    html_url: "https://lariamigurumi.com",
    images: [
      lari1,
      lari2,
      lariAdmDashboard,
      lariAdmCadastro,
      lariAdmLista,
      lari3,
      lari4
    ]
  },


  {
    name: "Amora Banho e Tosa — Sistema de Gestão",
    description: "Sistema web Full Stack desenvolvido como Projeto Integrador da FATEC para gerenciamento de um pet shop. Permite administrar clientes, pets, serviços e agendamentos, acompanhar o status dos atendimentos e consultar o histórico de alterações. Desenvolvido em PHP com arquitetura MVC, MySQL e PDO, utilizando JavaScript para interações dinâmicas na interface. Implementa autenticação por sessão, proteção CSRF, controle de tentativas de login contra ataques de força bruta e gerenciamento seguro de sessões. Ambiente de desenvolvimento containerizado com Docker.",
    language: "PHP 8.4 | MySQL 8.4 | JavaScript | HTML5 | CSS3 | Docker",
    html_url: "https://github.com/7lipe7/PI_2_semestre",
    images: [
      amoraBanhoEtosa,
      amoraBanhoEtosa1,
      amoraBanhoEtosa2,
      amoraBanhoEtosa3,
      amoraBanhoEtosa4,
      amoraBanhoEtosa5
    ]
  },

  {
    name: "Imobiliária Simplificada",
    description: " Sistema web desenvolvido como projeto acadêmico da disciplina DW2, voltado ao gerenciamento e à consulta de imóveis disponíveis para venda e aluguel.A aplicação permite cadastrar, consultar, editar e excluir imóveis, gerenciar imagens e pesquisar propriedades utilizando filtros por localização, finalidade, tipo, quantidade de quartos e faixa de preço",
    language: "PHP 8.3 /MySQL 8.0d/HTML5, CSS3 e JavaScript /Bootstrap 5.3 /Docker e Docker Compose/ViaCEP e Nominatim/ OpenStreetMap",
    html_url: "https://github.com/7lipe7/imobiliaria-simplificada",
    images: [dw2_1, dw2_2, dw2_3, dw2_4, dw2_5, dw2_6, dw2_7, dw2_8, dw2_9]
  },
  {
    name: "DinDin – Gestão Financeira",
    description: "Aplicação web Full Stack para gerenciamento financeiro pessoal, com front-end e back-end separados. Permite registrar despesas e receitas, visualizar gráficos de gastos e manter o controle das finanças. Autenticação de usuários com JWT, criação e consumo de APIs REST e persistência de dados com Supabase, publicada em ambiente de produção.",
    language: "React/Node.js/Supabase",
    html_url: "https://dindin-one.vercel.app/",
    images: [dindin1, dindin2, dindin3, dindin4, dindin5]
  },
  {
    name: "URL Shortener",
    description: "API REST para encurtamento de URLs, construída com foco em backend, boas práticas e arquitetura escalável.O sistema recebe uma URL longa, gera um código único e a disponibiliza como um link curto que redireciona (HTTP 302) para o endereço original, contabilizando os acessos.",
    language: "docker/Node.js/Supabase",
    html_url: "https://url-shortener-brown.vercel.app/",
    images: [Url]
  }

  ,
  {
    name: "Renata Bordados",
    description: "Projeto voltado para divulgação de trabalhos de bordado artesanal, com layout elegante e responsivo. Desenvolvido com foco em experiência do usuário, permitindo apresentar produtos de forma clara e profissional.",
    language: "HTML/CSS/JS",
    html_url: "https://7lipe7.github.io/renata_bordados/",
    images: [renata1, renata2, renata3, renata4]
  },

  {
    name: "quizz em react",
    description: "Aplicação de quiz interativo desenvolvida com React, utilizando componentização, Context API e gerenciamento de estado. O projeto possui seleção de categorias, perguntas e alternativas dinâmicas, sistema de pontuação e tela de resultado.",
    language: "React | JavaScript | Vite | CSS",
    html_url: "https://quizz-react-psi.vercel.app/",
    images: [quizz, quizz3, quizz2, quizz1]
  },
  {
    name: "Calc IMC",
    description: "Calculadora de IMC (Índice de Massa Corporal) desenvolvida com HTML, CSS e JavaScript. Permite aos usuários calcular seu IMC com base em altura e peso, fornecendo uma avaliação rápida da saúde.",
    language: "HTML/CSS/JS",
    html_url: "https://calc-imc-gamma-six.vercel.app/",
    images: [calc1, calc2]
  },
  {
    name: "Formulário Multi-etapas",
    description: "Formulário de múltiplas etapas desenvolvido com React, permitindo aos usuários preencher informações em etapas sequenciais. O projeto demonstra habilidades em gerenciamento de estado e navegação entre diferentes seções do formulário.",
    language: "React/JavaScript",
    html_url: "https://form-multstep.vercel.app/",
    images: [form1, form2, form3]
  },
  ,
  {
    name: "iPhone 13 – Página de Vendas",
    description: "Página de vendas do iPhone 13 desenvolvida com HTML, CSS e JavaScript. Permite aos usuários explorar os recursos e especificações do dispositivo, além de facilitar o processo de compra.",
    language: "HTML/CSS/JS",
    html_url: "https://7lipe7.github.io/iphone/",
    images: [iphone1, iphone2]
  }

]

const FEATURED_PROJECT_NAMES = new Set([
  "Lari Amigurumi — Sistema Full Stack",
  "Amora Banho e Tosa — Sistema de Gestão",
  "DinDin – Gestão Financeira",
  "Renata Bordados",
  "Imobiliária Simplificada"
]);


function Repos() {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [lightbox, setLightbox] = useState(null); // null = fechado | { images, index } = aberto

  const openLightbox = (images, index) => setLightbox({ images, index });
  const closeLightbox = () => setLightbox(null);
  const goPrev = () =>
    setLightbox((prev) =>
      prev
        ? {
          ...prev,
          index: (prev.index - 1 + prev.images.length) % prev.images.length,
        }
        : null
    );
  const goNext = () =>
    setLightbox((prev) =>
      prev
        ? {
          ...prev,
          index: (prev.index + 1) % prev.images.length,
        }
        : null
    );

  const visibleProjects = showAllProjects
    ? PROJECTS
    : PROJECTS.filter((project) => FEATURED_PROJECT_NAMES.has(project.name));

  return (
    <div className="project-container" id="projetos">
      <div className="title">
        <h2>
          Meus <span>Projetos </span>
        </h2>
      </div>
      <div className="repos-grid" id="repos-grid">
        {visibleProjects.map((project) => (
          <div className="repo-card" key={project.name}>
            <div className="repo-card-header">
              <h3>{project.name}</h3>
              <span className="repo-language">
                {project.language || "N/A"}
              </span>
            </div>
            {project.images && project.images.length > 0 && (
              <div className="repo-gallery">
                <div className="repo-gallery-track">
                  {project.images.map((img, i) => (
                    <img
                      key={img}
                      src={img}
                      alt={`${project.name} - imagem ${i + 1}`}
                      className="repo-gallery-img"
                      loading="lazy"
                      onClick={() => openLightbox(project.images, i)}
                    />
                  ))}
                </div>
              </div>
            )}
            <p className="repo-description">
              {project.description || "Sem descrição disponível"}
            </p>
            <div className="repo-card-footer">
              <a
                href={project.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-link"
              >
                {project.html_url.includes("github.io") ||
                  project.html_url.includes("vercel.app") ||
                  project.html_url.includes("onrender.com") ||
                  project.html_url.includes("lariamigurumi.com")

                  ? "Acessar Site"
                  : "Ver no GitHub"}
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="projects-toggle-container">
        <button
          type="button"
          className="projects-toggle"
          aria-expanded={showAllProjects}
          aria-controls="repos-grid"
          onClick={() => setShowAllProjects((isShowingAll) => !isShowingAll)}
        >
          {showAllProjects ? "Ver menos projetos" : "Ver mais projetos"}
        </button>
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
    </div>
  );
}

export default Repos;
