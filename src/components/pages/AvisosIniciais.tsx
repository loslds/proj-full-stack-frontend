// C:\repository\proj-full-stack-frontend\src\components\pages\AvisosIniciais.tsx
//
// Janelas de abertura da Home, na mesma ordem da Home antiga:
//   1. checagem do banco de dados e das tabelas (só fecha pelo botão);
//   2. "sistema inoperante", se a checagem falhou ou falta o cadastro inicial
//      (fecha sozinha).
// Ao fechar, a Home fica livre para a senha-master e a Instalação.
// Aparecem uma vez por abertura do sistema (voltam depois de um F5).
// PROVISÓRIAS: a dona vai tirá-las quando o sistema estiver pronto.

import React from 'react';
import { PageModal } from './PageModal';
import { CardCheckingSystema } from '@/cards/CardCheckingSystema';
import { ContentSysMainItens } from '@/cards/ContentSysMainItens';
import { AutoCloseTimer } from '@/components/AutoCloseTimer';
import type { SituacaoSistema } from './useVerificacao';

import btnFechar from '@/assets/defaults/btn/btn_def_q_close.svg';
import pnlNegado from '@/assets/defaults/pnl/pnl_def_ope_negacao.svg';

// Fica fora do componente: voltar à Home não repete as janelas.
let jaMostrou = false;

interface Props {
  situacao: SituacaoSistema;
  relatorio: string[];
  /** falta o cadastro inicial (empresa, funcionário e usuário) */
  incompleta: boolean;
}

export const AvisosIniciais: React.FC<Props> = ({ situacao, relatorio, incompleta }) => {
  const [fase, setFase] = React.useState<'checagem' | 'aviso' | 'fim'>(jaMostrou ? 'fim' : 'checagem');

  const encerrar = React.useCallback(() => {
    jaMostrou = true;
    setFase('fim');
  }, []);
  const fecharChecagem = React.useCallback(() => setFase('aviso'), []);

  const inoperante = situacao === 'erro' || incompleta;

  // Sem problema não há segundo aviso.
  React.useEffect(() => {
    if (fase === 'aviso' && !inoperante) encerrar();
  }, [fase, inoperante, encerrar]);

  if (fase === 'checagem') {
    return (
      <PageModal
        ptop="5%"
        pwidth="60%"
        pheight="auto"
        imgbm={btnFechar}
        titbm="Fechar..."
        titulo="Verificação de Checagem do Sistema"
        onclose={fecharChecagem}
      >
        {/* A janela tem a altura do conteúdo. Só a lista rola, até o que cabe na
            tela abaixo do título: assim o título e o botão fechar ficam à vista. */}
        <div style={{ overflow: 'auto', maxHeight: 'calc(90vh - 80px)' }}>
          <CardCheckingSystema
            messages={relatorio}
            systemOk={situacao === 'verificando' ? null : situacao === 'ok'}
            onClose={fecharChecagem}
          />
        </div>
      </PageModal>
    );
  }

  if (fase === 'aviso' && inoperante) {
    return (
      <PageModal
        ptop="10%"
        pwidth="50%"
        pheight="auto"
        imgbm={btnFechar}
        titbm="Fechar..."
        titulo="Verificação do Sistema"
        onclose={encerrar}
      >
        <img
          src={pnlNegado}
          alt=""
          width={100}
          height={100}
          style={{ display: 'block', margin: '16px auto', cursor: 'pointer' }}
          onClick={encerrar}
        />
        <ContentSysMainItens>
          <p>⛔ SISTEMA INOPERANTE.</p>
          <p>
            {situacao === 'erro'
              ? 'A verificação falhou. Entre em contato com o suporte.'
              : 'O cadastro inicial ainda não foi feito.'}
          </p>
        </ContentSysMainItens>
        <AutoCloseTimer seconds={5} onClose={encerrar} />
      </PageModal>
    );
  }

  return null;
};
