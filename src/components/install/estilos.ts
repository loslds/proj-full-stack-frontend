// Estilos da página de Instalação (cores só pelo tema).

import styled from 'styled-components';

/** Mensagem de cada tela, logo abaixo do cabeçalho. */
export const Subtitulo = styled.h2`
  margin: 0 0 16px;
  text-align: center;
  font-size: 17px;
`;

/** Conteúdo do cadastro: uma coluna centralizada. */
export const Centro = styled.div`
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
`;

export const Formulario = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 12px;
  align-content: start;

  h2,
  .inteiro {
    grid-column: 1 / -1;
    margin: 0;
  }

  label,
  .campo {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 14px;
  }

  label.marcar {
    flex-direction: row;
    align-items: center;
    gap: 8px;
  }

  input:not([type='checkbox']),
  select {
    padding: 9px 10px;
    font: inherit;
    color: inherit;
    background: ${({ theme }) => theme.colors.backgroundColor};
    border: 1px solid ${({ theme }) => theme.colors.borderColor};
    border-radius: 6px;
  }
`;

/** Agrupa os campos para travar todos de uma vez, sem mudar o desenho. */
export const Campos = styled.fieldset`
  display: contents;

  &:disabled input:not([type='checkbox']),
  &:disabled select,
  &:disabled button {
    background: ${({ theme }) => theme.colors.backgroundColorAlt};
    cursor: default;
  }
`;

export const BotaoEnviar = styled.button`
  grid-column: 1 / -1;
  justify-self: start;
  padding: 10px 32px;
  font: inherit;
  font-weight: 600;
  color: inherit;
  background: ${({ theme }) => theme.colors.headerBackground};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: wait;
  }
`;

/** Quadro do andamento, com a mesma borda e fundo do cabeçalho. */
export const Andamento = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 720px;
  margin: 0 auto 16px;
  padding: 10px 16px;
  background: ${({ theme }) => theme.colors.headerBackground};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;
`;

export const Marco = styled.span<{ $feito: boolean; $atual: boolean }>`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  padding: 4px;
  border-radius: 50%;
  background: ${({ theme, $feito }) => ($feito ? theme.colors.stepDone : theme.colors.stepPending)};
  /* a tela atual ganha um contorno */
  outline: ${({ theme, $atual }) => ($atual ? `3px solid ${theme.colors.textColor}` : 'none')};

  img {
    display: block;
    width: 44px;
    height: 44px;
  }
`;

/** Barra entre as imagens: 10px de altura e 100px de comprimento (encolhe no celular). */
export const Barra = styled.span<{ $feito: boolean }>`
  flex: 0 1 100px;
  height: 10px;
  background: ${({ theme, $feito }) => ($feito ? theme.colors.stepDone : theme.colors.stepPending)};
`;

/** Celular: botão do país ao lado do número. */
export const LinhaCelular = styled.div`
  display: flex;
  gap: 6px;

  input {
    flex: 1;
    min-width: 0;
  }
`;

export const BotaoPais = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 8px;
  font: inherit;
  color: inherit;
  white-space: nowrap;
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 6px;
  cursor: pointer;

  img {
    width: 24px;
    height: 16px;
  }
`;

/** Lista de países que abre abaixo do campo. */
export const Lista = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  background: ${({ theme }) => theme.colors.backgroundColorAlt};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 6px;

  ul {
    max-height: 200px;
    overflow: auto;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  li button {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    font: inherit;
    text-align: left;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
  }
  li button:hover,
  li[aria-selected='true'] button {
    background: ${({ theme }) => theme.colors.hoverColor};
  }
  img {
    width: 24px;
    height: 16px;
  }
`;
