// C:\repository\proj-full-stack-frontend\src\layoutpadrao\CarrosselBanner.tsx
//
// CARROSSEL de banner da Home: várias imagens trocando sozinhas.
// Recebe só uma lista de imagens (url + legenda). Hoje a lista é temporária;
// depois virá do backend (imagens da empresa, sorteadas), sem mudar este componente.
// Acessibilidade:
//   - botão de pausa/continuar, setas e bolinhas para escolher a imagem;
//   - pausa sozinho quando o mouse ou o foco estão em cima;
//   - se o usuário pediu "menos movimento" no sistema, NÃO troca sozinho.

import React from 'react';
import styled from 'styled-components';

export interface ImagemCarrossel {
  id: string | number;
  url: string;
  legenda?: string;
}

interface PropsCarrosselBanner {
  imagens: ImagemCarrossel[];
  /** Tempo entre as trocas, em milissegundos. */
  intervaloMs?: number;
}

/** O usuário pediu menos animação no sistema operacional? */
const prefereMenosMovimento = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ------------------------------------------------------------
// Estilos (cores só pelo tema)
// ------------------------------------------------------------

/** Altura proporcional e limitada: a página não "pula" a cada troca. */
const Caixa = styled.section`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 5;
  min-height: 160px;
  max-height: 360px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundColorAlt};
`;

/** Todas as imagens ficam empilhadas; só a atual aparece (troca suave). */
const Slide = styled.figure<{ $ativo: boolean }>`
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: ${({ $ativo }) => ($ativo ? 1 : 0)};
  visibility: ${({ $ativo }) => ($ativo ? 'visible' : 'hidden')};
  transition: opacity 0.6s ease, visibility 0.6s ease;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Legenda = styled.figcaption`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 8px 16px 8px 16px;
  font-size: 14px;
  color: #fff;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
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
  display: flex;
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
// Componente
// ------------------------------------------------------------

export const CarrosselBanner: React.FC<PropsCarrosselBanner> = ({
  imagens,
  intervaloMs = 6000,
}) => {
  const [atual, setAtual] = React.useState(0);
  // Pausa escolhida pelo usuário (botão). Começa pausado se pediu menos movimento.
  const [pausado, setPausado] = React.useState(prefereMenosMovimento);
  // Pausa temporária: mouse ou foco em cima do carrossel.
  const [emUso, setEmUso] = React.useState(false);

  const total = imagens.length;
  const irPara = React.useCallback(
    (i: number) => setAtual(total === 0 ? 0 : (i + total) % total),
    [total],
  );

  // Troca sozinho enquanto não está pausado.
  React.useEffect(() => {
    if (pausado || emUso || total < 2) return;
    const t = window.setInterval(() => setAtual((a) => (a + 1) % total), intervaloMs);
    return () => window.clearInterval(t);
  }, [pausado, emUso, total, intervaloMs]);

  if (total === 0) return null;

  return (
    <Caixa
      aria-roledescription="carrossel"
      aria-label="Imagens do sistema"
      onMouseEnter={() => setEmUso(true)}
      onMouseLeave={() => setEmUso(false)}
      onFocus={() => setEmUso(true)}
      onBlur={() => setEmUso(false)}
    >
      {imagens.map((img, i) => (
        <Slide
          key={img.id}
          $ativo={i === atual}
          aria-hidden={i !== atual}
          aria-label={`Imagem ${i + 1} de ${total}`}
        >
          <img src={img.url} alt={img.legenda ?? ''} />
          {img.legenda && <Legenda>{img.legenda}</Legenda>}
        </Slide>
      ))}

      {total > 1 && (
        <>
          <BotaoSeta type="button" $lado="esq" aria-label="Imagem anterior" onClick={() => irPara(atual - 1)}>
            ‹
          </BotaoSeta>
          <BotaoSeta type="button" $lado="dir" aria-label="Próxima imagem" onClick={() => irPara(atual + 1)}>
            ›
          </BotaoSeta>

          <Controles>
            <BotaoPausa
              type="button"
              aria-label={pausado ? 'Continuar troca automática' : 'Pausar troca automática'}
              title={pausado ? 'Continuar' : 'Pausar'}
              onClick={() => setPausado((p) => !p)}
            >
              {pausado ? '▶' : '❚❚'}
            </BotaoPausa>
            {imagens.map((img, i) => (
              <Bolinha
                key={img.id}
                type="button"
                $ativa={i === atual}
                aria-label={`Ir para a imagem ${i + 1}`}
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
