// C:\repository\proj-full-stack-frontend\src\layoutpadrao\JanelaModal.tsx
//
// JANELA MODAL padrão: o conteúdo escolhido no menu abre aqui. Usa o <dialog>
// do navegador (showModal), que bloqueia TUDO o que está atrás (inclusive o
// botão do menu), prende o teclado e devolve o foco ao fechar. Assim nunca há
// duas páginas abertas. Quem usa decide quando mostrar e dá o botão de sair.

import React from 'react';
import styled from 'styled-components';

const Janela = styled.dialog`
  box-sizing: border-box;
  width: min(960px, 96vw);
  max-height: 92vh;
  overflow: auto;
  padding: 0;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 2px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;

  &::backdrop {
    background: ${({ theme }) => theme.colors.scrimColor};
  }
`;

interface JanelaModalProps {
  /** Nome da janela para leitores de tela. */
  titulo: string;
  /** Chamado ao apertar Esc. */
  onFechar: () => void;
  children: React.ReactNode;
}

export const JanelaModal: React.FC<JanelaModalProps> = ({ titulo, onFechar, children }) => {
  const janelaRef = React.useRef<HTMLDialogElement | null>(null);

  React.useEffect(() => {
    const janela = janelaRef.current;
    if (!janela) return;

    // Trava a rolagem da página de baixo.
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    janela.showModal();
    // O foco automático pode cair num link no fim de um texto longo e rolar a
    // janela até lá: sempre abre mostrando o começo.
    janela.scrollTop = 0;

    return () => {
      janela.close();
      document.body.style.overflow = overflowAnterior;
    };
  }, []);

  return (
    <Janela
      ref={janelaRef}
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        onFechar();
      }}
    >
      {children}
    </Janela>
  );
};
