// C:\repository\proj-full-stack-frontend\src\components\pages\FiltroSlides.tsx
//
// Botões de filtro do carrossel da Home: só imagem, só vídeo, ou vídeo e imagem.
// Nenhum marcado = todos. Clicar de novo no botão marcado volta a mostrar todos.

import React from 'react';
import styled from 'styled-components';
import type { ItemCarrossel } from '@/layoutpadrao';
import { filtrarSlides, type TipoSlide } from './filtrarSlides';

const OPCOES: { tipo: TipoSlide; rotulo: string }[] = [
  { tipo: 'imagem', rotulo: 'Só imagem' },
  { tipo: 'video', rotulo: 'Só vídeo' },
  { tipo: 'ambos', rotulo: 'Imagem e vídeo' },
];

const Barra = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
`;

const Botao = styled.button`
  min-height: 36px;
  padding: 6px 16px;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.backgroundColor};
  color: ${({ theme }) => theme.colors.textColor};
  font-size: 14px;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.hoverColor};
  }
  /* marcado: cores invertidas */
  &[aria-pressed='true'],
  &[aria-pressed='true']:hover {
    background: ${({ theme }) => theme.colors.textColor};
    color: ${({ theme }) => theme.colors.backgroundColor};
  }
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.textColor};
    outline-offset: 2px;
  }
  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

interface PropsFiltroSlides {
  itens: ItemCarrossel[];
  selecionado: TipoSlide | null;
  onSelecionar: (tipo: TipoSlide | null) => void;
}

export const FiltroSlides: React.FC<PropsFiltroSlides> = ({ itens, selecionado, onSelecionar }) => (
  <Barra role="group" aria-label="Filtrar destaques">
    {OPCOES.map(({ tipo, rotulo }) => {
      const quantos = filtrarSlides(itens, tipo).length;
      const marcado = selecionado === tipo;

      return (
        <Botao
          key={tipo}
          type="button"
          aria-pressed={marcado}
          disabled={quantos === 0}
          onClick={() => onSelecionar(marcado ? null : tipo)}
        >
          {rotulo} ({quantos})
        </Botao>
      );
    })}
  </Barra>
);
