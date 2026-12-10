// C:\repository\proj-full-stack-frontend\src\components\install\TelaInstalacao.tsx
//
// Moldura das três telas da Instalação: cabeçalho (logo, título, tema),
// andamento na horizontal, mensagem da tela, campos ao centro,
// menu para ir direto à tela e rodapé Voltar / Continuar.
// "Continuar" só habilita depois de "Enviar", sem alteração pendente.
// Tela já gravada aparece travada, com o que o banco devolveu; "Alterar"
// libera os campos para corrigir e enviar de novo.

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import api_adm from '@/api/api_adm';
import { useAcessoContext } from '@/components/contexts/ContextAcesso';
import { logoutMaster } from '@/components/contexts/helpers/logoutMaster';
import { LayoutPadrao } from '@/layoutpadrao';
import { PageModal } from '@/components/pages/PageModal';
import { CardHlpInstall } from './CardHlpInstall';
import type { ConfigPagina } from '@/layoutpadrao';
import light from '@/themes/light';
import dark from '@/themes/dark';

import { BotaoEnviar, Campos, Centro, Formulario, Subtitulo } from './estilos';
import { PassosInstalacao } from './PassosInstalacao';
import { ETAPAS, type CadastroInicial, type Etapa } from './tipos';

import lgSistema from '@/assets/defaults/lg/lg_def_ope_sistema.svg';
import btnFechar from '@/assets/defaults/btn/btn_def_q_close.svg';

const mensagemDoErro = (erro: unknown) =>
  (axios.isAxiosError(erro) && erro.response?.data?.message) || 'Não foi possível falar com o servidor.';

interface Props {
  etapa: Etapa;
  subtitulo: string;
  /** Preenche a tela com o que já está gravado (use useCallback). */
  onCarregar: (dados: CadastroInicial) => void;
  /** O que enviar; texto = aviso, e nada é enviado. */
  montarCorpo: () => object | string;
  /** Há mudança na tela ainda não enviada? */
  alterada: boolean;
  onEnviado: () => void;
  /** Os campos do formulário; recebem o que já está gravado. */
  children: (feitas: Record<Etapa, boolean>) => React.ReactNode;
}

const nada = { empresa: false, cadastro: false, usuario: false };

export const TelaInstalacao: React.FC<Props> = ({
  etapa, subtitulo, onCarregar, montarCorpo, alterada, onEnviado, children,
}) => {
  const navigate = useNavigate();
  const { state, dispatch } = useAcessoContext();

  const [temaEscuro, setTemaEscuro] = React.useState(false);
  const [ajudaInstalacao, setAjudaInstalacao] = React.useState(false);
  const [mensagem, setMensagem] = React.useState('Preencha os dados e clique em Enviar.');
  const [enviando, setEnviando] = React.useState(false);
  const [editando, setEditando] = React.useState(false);
  const [feitas, setFeitas] = React.useState<Record<Etapa, boolean>>(nada);

  const receber = React.useCallback((dados: CadastroInicial) => {
    setFeitas({ empresa: !!dados.empresa, cadastro: !!dados.cadastro, usuario: !!dados.usuario });
    onCarregar(dados);
  }, [onCarregar]);

  React.useEffect(() => {
    if (!state.ismaster) return;
    const controle = new AbortController();

    api_adm
      .get<{ dados: CadastroInicial }>('/instalacao', { signal: controle.signal })
      .then(({ data }) => {
        receber(data.dados);
        if (data.dados[etapa]) setMensagem('Dados já gravados. Para corrigir, clique em Alterar.');
      })
      .catch((erro) => {
        if (!controle.signal.aborted) setMensagem(mensagemDoErro(erro));
      });

    return () => controle.abort();
  }, [state.ismaster, receber, etapa]);

  const indice = ETAPAS.findIndex((e) => e.id === etapa);
  const ultima = indice === ETAPAS.length - 1;
  const travada = feitas[etapa] && !editando;
  const pronta = travada && !alterada;

  /** Só se chega a uma tela quando as anteriores estão gravadas. */
  const liberada = (i: number) => ETAPAS.slice(0, i).every((e) => feitas[e.id]);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const corpo = montarCorpo();
    if (typeof corpo === 'string') {
      setMensagem(corpo);
      return;
    }
    setEnviando(true);
    setMensagem('Enviando...');
    try {
      const { data } = await api_adm.post<{ dados: CadastroInicial }>(`/instalacao/${etapa}`, corpo);
      onEnviado();
      // a resposta traz o que foi lido do banco depois de gravar
      receber(data.dados);
      setEditando(false);
      setMensagem(
        ultima
          ? 'Cadastro completo. Confira: Alterar corrige, Concluir encerra.'
          : 'Gravado. Confira: Alterar corrige, Continuar avança.',
      );
    } catch (erro) {
      setMensagem(mensagemDoErro(erro));
    } finally {
      setEnviando(false);
    }
  };

  const config: ConfigPagina = {
    titulo: 'Instalação',
    logo: lgSistema,
    titleLogo: 'Sistema',
    titleAjuda: 'Ajuda da Instalação',
    onClickAjuda: () => setAjudaInstalacao(true),
    itensMenu: ETAPAS.map((item, i) => ({
      id: item.id,
      rotulo: item.rotulo,
      desabilitado: !state.ismaster || !liberada(i),
      onClick: () => navigate(`/install/${item.id}`),
    })),
    acoesRodape: [
      {
        id: 'voltar',
        rotulo: 'Voltar',
        // O que não foi enviado é descartado. Voltar da primeira tela sai da
        // instalação E da senha-master: sem o cadastro, a Home fica sem ação.
        onClick: () => {
          if (indice > 0) {
            navigate(`/install/${ETAPAS[indice - 1].id}`);
            return;
          }
          navigate('/');
          logoutMaster(dispatch);
        },
      },
      {
        id: 'continuar',
        rotulo: ultima ? 'Concluir' : 'Continuar',
        desabilitado: !state.ismaster || !pronta,
        // Concluir encerra a instalação: volta à Home sem a senha-master,
        // onde só resta o acesso pelo Login.
        onClick: () => {
          if (!ultima) {
            navigate(`/install/${ETAPAS[indice + 1].id}`);
            return;
          }
          navigate('/');
          logoutMaster(dispatch);
        },
      },
    ],
  };

  return (
    <ThemeProvider theme={temaEscuro ? dark : light}>
      <LayoutPadrao
        config={config}
        temaEscuro={temaEscuro}
        onAlternarTema={() => setTemaEscuro((a) => !a)}
        mensagem={mensagem}
      >
        {state.ismaster && <PassosInstalacao atual={etapa} feitas={feitas} />}
        <Subtitulo>{subtitulo}</Subtitulo>
        {!state.ismaster ? (
          <p role="alert">Para fazer a instalação, volte à Home e entre com a senha-master.</p>
        ) : (
          <Centro>
            <Formulario onSubmit={enviar}>
              <Campos disabled={travada}>{children(feitas)}</Campos>
              {/* as keys evitam que o clique em Alterar já envie o formulário */}
              {travada ? (
                <BotaoEnviar
                  key="alterar"
                  type="button"
                  onClick={() => {
                    setEditando(true);
                    setMensagem('Altere o que precisar e clique em Enviar.');
                  }}
                >
                  Alterar
                </BotaoEnviar>
              ) : (
                <BotaoEnviar key="enviar" type="submit" disabled={enviando}>Enviar</BotaoEnviar>
              )}
            </Formulario>
          </Centro>
        )}
      </LayoutPadrao>

      {ajudaInstalacao && (
        <PageModal
          ptop="1%"
          pwidth="80%"
          pheight="95%"
          imgbm={btnFechar}
          titbm="Fechar..."
          titulo="Help Instalação do Sistema."
          onclose={() => setAjudaInstalacao(false)}
        >
          <CardHlpInstall imgpnl={lgSistema} onclosesair={() => setAjudaInstalacao(false)} />
        </PageModal>
      )}
    </ThemeProvider>
  );
};
