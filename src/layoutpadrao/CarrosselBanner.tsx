// C:\repository\proj-full-stack-frontend\src\layoutpadrao\CarrosselBanner.tsx
//
// CARROSSEL de banner da Home: slides trocando sozinhos.
// Cada item tem vídeo, imagem ou os dois (vídeo com a imagem ao lado), mais
// título e descrição. Quem busca os itens é a página; o componente só mostra.
// Acessibilidade:
//   - botão de pausa/continuar, setas e bolinhas para escolher o slide;
//   - usar o mouse ou o teclado em cima dele interrompe o relógio (e o vídeo);
//   - parado há 30 s sem uso, volta sozinho a trocar de 15 em 15 s;
//   - se o usuário pediu "menos movimento" no sistema, começa pausado e não
//     volta sozinho.

import React from 'react';
import styled from 'styled-components';

export interface ItemCarrossel {
  id: string | number;
  titulo: string;
  descricao?: string;
  imagem?: string;
  video?: string;
  /** Tempo na tela, em milissegundos. */
  duracaoMs?: number;
}

interface PropsCarrosselBanner {
  itens: ItemCarrossel[];
  /** Tempo usado quando o item não informa o seu. */
  intervaloMs?: number;
  /** Parado e sem uso por este tempo, o carrossel volta a andar sozinho. */
  retomadaMs?: number;
}

/** O usuário pediu menos animação no sistema operacional? */
const prefereMenosMovimento = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ------------------------------------------------------------
// Estilos (cores só pelo tema)
// ------------------------------------------------------------

/** Altura fixa por tamanho de tela: a página não "pula" a cada troca. */
const Caixa = styled.section`
  position: relative;
  width: 100%;
  height: clamp(320px, 58vh, 520px);
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundColorAlt};
`;

/** Todos os slides ficam empilhados; só o atual aparece (troca suave). */
const Slide = styled.figure<{ $ativo: boolean }>`
  position: absolute;
  inset: 0;
  margin: 0;
  /* o espaço de baixo é dos controles */
  padding: 16px 52px 52px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: ${({ $ativo }) => ($ativo ? 1 : 0)};
  visibility: ${({ $ativo }) => ($ativo ? 'visible' : 'hidden')};
  transition: opacity 0.6s ease, visibility 0.6s ease;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/** Vídeo e imagem lado a lado, sem cortar nenhum dos dois. */
const Midias = styled.div`
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;

  video,
  img {
    min-width: 0;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: 6px;
  }
  video {
    height: 100%;
  }

  /* tela estreita: um embaixo do outro, para não ficarem minúsculos */
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 8px;

    video,
    img {
      flex: 0 1 auto;
      min-height: 0;
    }
    video {
      flex: 1 1 0;
      height: auto;
    }
  }
`;

const Legenda = styled.figcaption`
  max-width: 100%;
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textColor};

  strong {
    display: block;
    font-size: 18px;
  }
`;

const BotaoSeta = styled.button<{ $lado: 'esq' | 'dir' }>`
  position: absolute;
  top: 50%;
  ${({ $lado }) => ($lado === 'esq' ? 'left: 8px;' : 'right: 8px;')}
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.backgroundColor};
  color: ${({ theme }) => theme.colors.textColor};
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.85;

  &:hover {
    opacity: 1;
    background: ${({ theme }) => theme.colors.hoverColor};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textColor};
    outline-offset: 2px;
  }
`;

/** Faixa de baixo: pausa à esquerda das bolinhas, no canto direito. */
const Controles = styled.div`
  position: absolute;
  right: 8px;
  bottom: 8px;
  max-width: calc(100% - 16px);
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 4px 8px;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
`;

const BotaoPausa = styled.button`
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.textColor};
  font-size: 13px;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textColor};
    outline-offset: 1px;
  }
`;

const Bolinha = styled.button<{ $ativa: boolean }>`
  width: 10px;
  height: 10px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.textColor};
  border-radius: 50%;
  background: ${({ $ativa, theme }) => ($ativa ? theme.colors.textColor : 'transparent')};
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textColor};
    outline-offset: 2px;
  }
`;

// ------------------------------------------------------------
// Componentes
// ------------------------------------------------------------

/** Vídeo sem som, em repetição; para junto com o carrossel. */
const VideoSlide: React.FC<{ src: string; titulo: string; tocando: boolean }> = ({
  src,
  titulo,
  tocando,
}) => {
  const ref = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // o React não garante o atributo "muted", exigido para tocar sozinho
    video.muted = true;
    if (tocando) video.play().catch(() => {});
    else video.pause();
  }, [tocando]);

  return <video ref={ref} src={src} aria-label={titulo} muted loop playsInline preload="auto" />;
};

export const CarrosselBanner: React.FC<PropsCarrosselBanner> = ({
  itens,
  intervaloMs = 15000,
  retomadaMs = 30000,
}) => {
  const [posicao, setAtual] = React.useState(0);
  // Pausa escolhida pelo usuário (botão). Começa pausado se pediu menos movimento.
  const [pausado, setPausado] = React.useState(prefereMenosMovimento);
  // Pausa temporária: mouse ou teclado em uso no carrossel.
  const [emUso, setEmUso] = React.useState(false);
  // Segundo do último uso: reinicia a contagem para voltar a andar.
  const [ultimoUso, setUltimoUso] = React.useState(0);

  const usar = () => {
    setEmUso(true);
    // em segundos: mover o mouse não redesenha a tela a cada pixel
    setUltimoUso(Math.floor(Date.now() / 1000));
  };

  const total = itens.length;
  // se a lista encolher, não aponta para um item que não existe mais
  const atual = posicao < total ? posicao : 0;
  const parado = pausado || emUso;
  const tocando = !parado;
  const duracao = itens[atual]?.duracaoMs ?? intervaloMs;

  const irPara = React.useCallback(
    (i: number) => setAtual(total === 0 ? 0 : (i + total) % total),
    [total],
  );

  // Troca sozinho enquanto não está pausado, respeitando o tempo de cada item.
  React.useEffect(() => {
    if (!tocando || total < 2) return;
    const t = window.setTimeout(() => setAtual((atual + 1) % total), duracao);
    return () => window.clearTimeout(t);
  }, [tocando, total, atual, duracao]);

  // Parado e sem uso: volta sozinho (inclusive se foi pausado no botão).
  React.useEffect(() => {
    if (!parado || prefereMenosMovimento()) return;
    const t = window.setTimeout(() => {
      setPausado(false);
      setEmUso(false);
    }, retomadaMs);
    return () => window.clearTimeout(t);
  }, [parado, ultimoUso, retomadaMs]);

  if (total === 0) return null;

  return (
    <Caixa
      aria-roledescription="carrossel"
      aria-label="Trabalhos em destaque"
      onMouseEnter={usar}
      onMouseMove={usar}
      onMouseDown={usar}
      onMouseLeave={() => setEmUso(false)}
      onFocus={usar}
      onKeyDown={usar}
      onBlur={() => setEmUso(false)}
    >
      {itens.map((item, i) => {
        // carrega só o slide atual e os vizinhos
        const perto = [atual, (atual + 1) % total, (atual - 1 + total) % total].includes(i);

        return (
          <Slide
            key={item.id}
            $ativo={i === atual}
            aria-hidden={i !== atual}
            aria-label={`Slide ${i + 1} de ${total}`}
          >
            <Midias>
              {perto && item.video && (
                <VideoSlide src={item.video} titulo={item.titulo} tocando={i === atual && tocando} />
              )}
              {perto && item.imagem && <img src={item.imagem} alt={item.titulo} />}
            </Midias>
            <Legenda>
              <strong>{item.titulo}</strong>
              {item.descricao}
            </Legenda>
          </Slide>
        );
      })}

      {total > 1 && (
        <>
          <BotaoSeta type="button" $lado="esq" aria-label="Slide anterior" onClick={() => irPara(atual - 1)}>
            ‹
          </BotaoSeta>
          <BotaoSeta type="button" $lado="dir" aria-label="Próximo slide" onClick={() => irPara(atual + 1)}>
            ›
          </BotaoSeta>

          <Controles>
            <BotaoPausa
              type="button"
              aria-label={pausado ? 'Continuar troca automática' : 'Pausar troca automática'}
              title={pausado ? 'Continuar' : 'Pausar'}
              onClick={() => {
                // "Continuar" volta na hora, mesmo com o mouse em cima
                if (pausado) setEmUso(false);
                setPausado(!pausado);
              }}
            >
              {pausado ? '▶' : '❚❚'}
            </BotaoPausa>
            {itens.map((item, i) => (
              <Bolinha
                key={item.id}
                type="button"
                $ativa={i === atual}
                aria-label={`Ir para o slide ${i + 1}`}
                aria-current={i === atual}
                onClick={() => irPara(i)}
              />
            ))}
          </Controles>
        </>
      )}
    </Caixa>
  );
};
