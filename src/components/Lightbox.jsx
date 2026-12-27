import { useEffect, useCallback } from "react";
import "./Lightbox.css";

/**
 * Lightbox reutilizável para visualização de imagens em tela cheia.
 *
 * @param {Object} props
 * @param {boolean} props.estaAberto - Se o lightbox está aberto
 * @param {string[]} props.imagens - Lista de URLs/imports das imagens
 * @param {number} props.indiceAtual - Índice da imagem atualmente exibida
 * @param {() => void} props.onFechar - Função chamada ao fechar
 * @param {() => void} props.onAnterior - Função chamada para imagem anterior
 * @param {() => void} props.onProximo - Função chamada para próxima imagem
 */
export default function Lightbox({
  estaAberto,
  imagens = [],
  indiceAtual = 0,
  onFechar,
  onAnterior,
  onProximo,
}) {
  const manipularTecla = useCallback(
    (e) => {
      if (!estaAberto) return;
      if (e.key === "Escape") {
        onFechar();
      } else if (e.key === "ArrowLeft") {
        onAnterior();
      } else if (e.key === "ArrowRight") {
        onProximo();
      }
    },
    [estaAberto, onFechar, onAnterior, onProximo]
  );

  useEffect(() => {
    if (!estaAberto) return;
    document.addEventListener("keydown", manipularTecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", manipularTecla);
      document.body.style.overflow = "";
    };
  }, [estaAberto, manipularTecla]);

  if (!estaAberto || imagens.length === 0) return null;

  const manipularCliqueFundo = (e) => {
    // Fecha apenas se clicar no backdrop (fora do conteúdo da imagem)
    if (e.target === e.currentTarget) {
      onFechar();
    }
  };

  return (
    <div
      className="fundo-lightbox"
      onClick={manipularCliqueFundo}
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de imagem em tela cheia"
    >
      <button
        type="button"
        className="botao-fechar-lightbox"
        onClick={onFechar}
        aria-label="Fechar visualizador de imagem"
      >
        &times;
      </button>

      <div className="conteudo-lightbox" onClick={(e) => e.stopPropagation()}>
        {imagens.length > 1 && (
          <button
            type="button"
            className="navegacao-lightbox navegacao-anterior"
            onClick={onAnterior}
            aria-label="Imagem anterior"
          >
            &#10094;
          </button>
        )}

        <img
          className="imagem-lightbox"
          src={imagens[indiceAtual]}
          alt="Visualização ampliada da imagem do projeto"
          loading="lazy"
          decoding="async"
        />

        {imagens.length > 1 && (
          <button
            type="button"
            className="navegacao-lightbox navegacao-proxima"
            onClick={onProximo}
            aria-label="Próxima imagem"
          >
            &#10095;
          </button>
        )}

        {imagens.length > 1 && (
          <span className="contador-lightbox" aria-hidden="true">
            {indiceAtual + 1} / {imagens.length}
          </span>
        )}
      </div>
    </div>
  );
}
