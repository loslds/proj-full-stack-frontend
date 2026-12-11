// C:\repository\proj-full-stack-frontend\src\components\pages\modulos\NovoConfig.tsx
//
// Página CONFIG (rota "/novo-config", só com a senha-master), no LayoutPadrao.
// O menu vertical repete o que existe no Config antigo. Por enquanto é só o
// layout: cada ação será ligada depois, uma a uma, em janela modal.

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';

import light from '@/themes/light';
import dark from '@/themes/dark';
import { JanelaModal, LayoutPadrao } from '@/layoutpadrao';
import { CardHlpConfigPage } from '@/cards/CardHlpConfigPage';
import { CardHlpIncluirSlides } from '@/cards/CardHlpIncluirSlides';
import type { ConfigPagina, ItemMenu } from '@/layoutpadrao';
import { useSystemTables } from '@/funcs/funcs/useSystemTables';
import { useAcessoContext } from '@/components/contexts/ContextAcesso';

import lgConfig from '@/assets/defaults/lg/lg_def_mod_config.svg';
import btnVoltar from '@/assets/defaults/btn/btn_def_c_voltar.svg';

const NovoConfig: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch } = useAcessoContext();
  const [temaEscuro, setTemaEscuro] = React.useState(false);
  const [mensagem, setMensagem] = React.useState('Aguardando seleção...');
  const [tabela, setTabela] = React.useState('');
  const { options, loading, error } = useSystemTables();
  const [incluirSlides, setIncluirSlides] = React.useState(false);
  const fecharSlides = () => setIncluirSlides(false);
  const [helpPagina, setHelpPagina] = React.useState(false);
  const fecharHelp = () => setHelpPagina(false);

  /** Item cuja ação ainda não foi ligada nesta tela. */
  const pendente = (id: string, rotulo: string): ItemMenu => ({
    id,
    rotulo,
    onClick: () => setMensagem(`${rotulo}: ainda não ligado nesta tela.`),
  });

  // A tabela escolhida vai para o ContextAcesso (o Status vai mostrá-la).
  const selecionarTabela = (nome: string) => {
    setTabela(nome);
    dispatch({ type: 'nametable', payload: nome });
    setMensagem(`Tabela selecionada: ${nome}.`);
  };

  // Ao sair da página, nenhuma tabela fica selecionada.
  React.useEffect(() => () => dispatch({ type: 'nametable', payload: '' }), [dispatch]);

  const itensMenu: ItemMenu[] = [
    {
      id: 'tabelas',
      rotulo: loading ? 'Carregando...' : error ? 'Erro no sistema' : 'Tabelas do Sistema',
      desabilitado: loading || Boolean(error),
      subitens: options.map((opcao) => ({
        id: `tabela-${opcao.value}`,
        rotulo: opcao.label,
        manterAberto: true,
        onClick: () => selecionarTabela(opcao.value),
      })),
    },
    // Só aparece depois de escolher a tabela.
    ...(tabela
      ? [{ id: 'tabela-atual', rotulo: `Tabela: ${tabela}`, manterAberto: true }]
      : []),
    {
      id: 'acoes',
      rotulo: 'Ações',
      // Ainda não ligado.
      desabilitado: true,
      subitens: [
        pendente('refrescar', 'Refrescar'),
        {
          id: 'operacoes',
          rotulo: 'Operações',
          subitens: [
            {
              id: 'visualizacoes',
              rotulo: 'Visualizações',
              subitens: [
                pendente('ver-default', 'Default'),
                pendente('ver-lista', 'Lista'),
                pendente('ver-detalhes', 'Detalhes'),
                {
                  id: 'filtrar',
                  rotulo: 'Filtrar',
                  subitens: [
                    pendente('filtrar-campos', 'Campos'),
                    pendente('filtrar-texto', 'Texto'),
                    pendente('filtrar-id', 'ID'),
                  ],
                },
              ],
            },
            {
              id: 'listar',
              rotulo: 'Listar',
              subitens: [
                pendente('listar-simples', 'Lst. Simples'),
                pendente('listar-detalhada', 'Lst. Detalhada'),
                pendente('listar-impressao', 'Impressão'),
              ],
            },
            pendente('incluir', 'Incluir'),
            pendente('alterar', 'Alterar'),
            pendente('excluir', 'Excluir'),
          ],
        },
      ],
    },
    {
      id: 'util',
      rotulo: 'Utilitários',
      // Ainda não ligado.
      desabilitado: true,
      subitens: [
        {
          id: 'util-tabelas',
          rotulo: 'Tabelas',
          subitens: [
            pendente('resetar-atual', 'Resetar Atual'),
            pendente('seed-atual', 'Seed Atual'),
            pendente('sincronizar-atual', 'Sincronizar Atual'),
            pendente('atualizar-systables', 'Atualizar Systables'),
          ],
        },
        {
          id: 'util-sistema',
          rotulo: 'Sistema',
          subitens: [
            pendente('checkout', 'Checkout'),
            pendente('seeds-gerais', 'Seeds Gerais'),
            pendente('reprocessar-imagens', 'Reproc. Imgs'),
            pendente('sincronizacao', 'Sincronização'),
          ],
        },
        {
          id: 'util-seguranca',
          rotulo: 'Segurança',
          subitens: [
            pendente('logoff-master', 'Logoff Master'),
            pendente('limpar-sessao', 'Limpar Sessão'),
            pendente('verificar-acessos', 'Verifica Acessos'),
          ],
        },
      ],
    },
    {
      id: 'ferramentas',
      rotulo: 'Ferramentas',
      // Inclusão automática de fotos e vídeos na tabela slides.
      subitens: [
        {
          id: 'incluir-slides',
          rotulo: 'Incluir fotos e vídeos (slides)',
          onClick: () => setIncluirSlides(true),
        },
      ],
    },
    // Separados das ações da tabela.
    // Status: janela com as variáveis do ContextAcesso (ainda não ligada).
    { id: 'status', rotulo: 'Status', separadoAntes: true, desabilitado: true },
    // Enquanto as ações não estão ligadas aqui, a tela antiga continua à mão.
    { id: 'antigo', rotulo: 'Config antigo', onClick: () => navigate('/modulos/config') },
  ];

  const config: ConfigPagina = {
    titulo: 'Config',
    logo: lgConfig,
    titleLogo: 'Config',
    // Ajuda da Página: item padrão no fim do menu (abre em janela modal).
    titleAjuda: 'Ajuda da Página',
    onClickAjuda: () => setHelpPagina(true),
    itensMenu,
    acoesRodape: [{ id: 'voltar', rotulo: 'Voltar', imagem: btnVoltar, onClick: () => navigate('/') }],
  };

  return (
    // O ThemeProvider fica FORA do layout para o tema pintar a página inteira.
    <ThemeProvider theme={temaEscuro ? dark : light}>
      <LayoutPadrao
        config={config}
        temaEscuro={temaEscuro}
        onAlternarTema={() => setTemaEscuro((anterior) => !anterior)}
        mensagem={mensagem}
      >
        {incluirSlides && (
          <JanelaModal titulo="Incluir fotos e vídeos" onFechar={fecharSlides}>
            <CardHlpIncluirSlides onFechar={fecharSlides} />
          </JanelaModal>
        )}
        {helpPagina && (
          <JanelaModal titulo="Help do Config" onFechar={fecharHelp}>
            <CardHlpConfigPage imgcardpage={lgConfig} onclosesair={fecharHelp} />
          </JanelaModal>
        )}
      </LayoutPadrao>
    </ThemeProvider>
  );
};

export default NovoConfig;
