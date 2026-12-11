// C:\repository\proj-full-stack-frontend\src\cards\CardHlpSobre.tsx
//
// Texto "Sobre o sistema", aberto pelo botão Sobre dos Visitantes.
// Texto em TESTE: a dona ainda vai revisar.

import React from 'react';
import styled from 'styled-components';

import btnSair from '@/assets/defaults/btn/btn_def_c_sair.svg';

const VERSAO = '1.0';
const ANO = 2026;

const Cartao = styled.article`
  box-sizing: border-box;
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 16px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textColor};

  h2 {
    margin: 24px 0 8px;
    font-size: 1.15rem;
    border-bottom: 2px solid ${({ theme }) => theme.colors.borderColor};
  }

  ul {
    margin: 0;
    padding-left: 20px;
  }
`;

const Destaque = styled.header`
  text-align: center;
  padding: 16px;
  border: 3px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;

  strong {
    display: block;
    font-size: 2rem;
  }
`;

const BotaoFechar = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 24px auto 0;
  padding: 6px 24px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 2px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 6px;

  img {
    width: 25px;
    height: 25px;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.hoverColor};
  }
`;

interface CardHlpSobreProps {
  onFechar: () => void;
}

export const CardHlpSobre: React.FC<CardHlpSobreProps> = ({ onFechar }) => (
  <Cartao>
    <Destaque>
      <strong>
        Versão {VERSAO} · {ANO}
      </strong>
      Sistema de controle para empresas de bordados e laser (em fase de testes)
    </Destaque>

    <h2>Elaboração e programação</h2>
    <p>
      Sistema desenvolvido sob medida, para ser usado no computador (desktop) ou no celular (mobile),
      pelo navegador.
    </p>
    <ul>
      <li>
        <b>Telas:</b> TypeScript, com React, styled-components e Vite.
      </li>
      <li>
        <b>Servidor:</b> TypeScript, com Node.js, Express e TypeORM.
      </li>
      <li>
        <b>Banco de dados:</b> MySQL.
      </li>
    </ul>

    <h2>Atividades e especialidades</h2>
    <ul>
      <li>
        <b>Bordados</b> em diversos materiais, formas e motivos.
      </li>
      <li>
        <b>Corte a laser</b> em diversos materiais.
      </li>
      <li>
        <b>Gravação a laser</b> em diversos materiais.
      </li>
      <li>
        <b>Design:</b> criação de artes, desenhos e motivos.
      </li>
    </ul>

    <h2>Controles para a empresa</h2>
    <p>
      O sistema é voltado ao controle de empresas que produzem bordados e trabalhos a laser, acompanhando
      desde o atendimento do cliente até a entrega.
    </p>

    <BotaoFechar type="button" onClick={onFechar}>
      <img src={btnSair} alt="" />
      Fechar
    </BotaoFechar>
  </Cartao>
);
