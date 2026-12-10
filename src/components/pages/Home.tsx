// C:\repository\proj-full-stack-frontend\src\components\pages\Home.tsx
//
// HOME do sistema (rota "/"), no LayoutPadrao.
// A Home anterior foi guardada fora do projeto (docs/arquivos-guardados.md).

import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';

import { useAcessoContext } from '@/components/contexts/ContextAcesso';
import { logoutMaster } from '@/components/contexts/helpers/logoutMaster';
import { logoutLogin } from '@/components/contexts/helpers/logoutLogin';
import { PageModal } from './PageModal';
import { CardHlpHomePage } from '@/cards/CardHlpHomePage';
import { CardHlpInstall } from '@/components/install/CardHlpInstall';
import { CardLogoffMaster } from '@/cards/CardLogoffMaster';
import { CardHlpBtnLoginModPage } from '@/cards/CardHlpBtnLoginModPage';

import light from '@/themes/light';
import dark from '@/themes/dark';
import { LayoutPadrao, CarrosselBanner } from '@/layoutpadrao';
import type { ConfigPagina, ItemMenu } from '@/layoutpadrao';
import { useSlidesHome } from './useSlidesHome';
import { useInstalacao } from '@/components/install/useInstalacao';
import { useVerificacao } from './useVerificacao';
import { AvisosIniciais } from './AvisosIniciais';
import { FiltroSlides } from './FiltroSlides';
import { filtrarSlides, type TipoSlide } from './filtrarSlides';

import lgSistema from '@/assets/defaults/lg/lg_def_ope_sistema.svg';
import btnVisitante from '@/assets/defaults/btn/btn_def_mod_c_visitantes.svg';
import btnRecepcao from '@/assets/defaults/btn/btn_def_mod_c_recepcao.svg';
import btnDesign from '@/assets/defaults/btn/btn_def_mod_c_design.svg';
import btnProducao from '@/assets/defaults/btn/btn_def_mod_c_producao.svg';
import btnAcabamento from '@/assets/defaults/btn/btn_def_mod_c_acabamento.svg';
import btnExpedicao from '@/assets/defaults/btn/btn_def_mod_c_expedicao.svg';
import btnAdministracao from '@/assets/defaults/btn/btn_def_mod_c_administracao.svg';
import btnConfig from '@/assets/defaults/btn/btn_def_mod_c_config.svg';
import btnSair from '@/assets/defaults/btn/btn_def_c_sair.svg';
import btnLogin from '@/assets/defaults/btn/btn_def_ope_q_login.svg';
import btnAvatar from '@/assets/defaults/ft/ft_def_c_default.svg';
import btnMaster from '@/assets/defaults/btn/btn_def_q_master.svg';
import btnFechar from '@/assets/defaults/btn/btn_def_q_close.svg';
import btnAjuda from '@/assets/defaults/btn/btn_def_c_help.svg';
import { podeAbrir } from '@/helpers/permissoes';
import pnlMaster from '@/assets/defaults/pnl/pnl_def_ope_master.svg';

// ------------------------------------------------------------
// Estilo do conteúdo desta página (cores só pelo tema)
// ------------------------------------------------------------

const Saudacao = styled.p`
  margin: 0 0 16px;
`;

const Alerta = styled.div`
  margin: 0 0 16px;
  padding: 12px 16px;
  border: 2px solid ${({ theme }) => theme.colors.textColor};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundColorAlt};

  p {
    margin: 0 0 8px;
  }
  ul {
    margin: 0 0 12px;
    max-height: 160px;
    overflow: auto;
  }
  button {
    min-height: 36px;
    padding: 6px 16px;
    border: 1px solid ${({ theme }) => theme.colors.borderColor};
    border-radius: 18px;
    background: ${({ theme }) => theme.colors.backgroundColor};
    color: ${({ theme }) => theme.colors.textColor};
    cursor: pointer;
  }
`;

// ------------------------------------------------------------
// Página
// ------------------------------------------------------------

const Home: React.FC = () => {
  const navigate = useNavigate();
  // Estado de acesso do sistema (login e chave-master), vindo do AcessoProvider.
  const { state, dispatch } = useAcessoContext();
  // Slides do carrossel, vindos do backend.
  const { itens: slides, situacao: situacaoSlides } = useSlidesHome();
  // PRIMEIRO ACESSO: chave-master ativa e cadastro de instalação incompleto.
  const instalacaoCompleta = useInstalacao();
  // Verificação do banco: sem passar nela ninguém usa o sistema.
  const verificacao = useVerificacao();
  const liberado = verificacao.situacao === 'ok';
  const comErro = verificacao.situacao === 'erro';
  // Sem o cadastro completo ninguém usa os módulos, com ou sem master.
  const incompleta = instalacaoCompleta === false;
  const primeiroAcesso = state.ismaster && incompleta;
  // Filtro dos destaques por tipo de mídia (null = todos).
  const [filtro, setFiltro] = React.useState<TipoSlide | null>(null);
  // Janelas: abortar a chave-master e dados do usuário logado.
  const [abortarMaster, setAbortarMaster] = React.useState(false);
  const [dadosUsuario, setDadosUsuario] = React.useState(false);
  // Janela de ajuda da Home (item de ajuda do menu).
  const [ajuda, setAjuda] = React.useState(false);
  const [ajudaInstalacao, setAjudaInstalacao] = React.useState(false);

  // Tema da página: o Switch do cabeçalho alterna entre claro e escuro.
  const [temaEscuro, setTemaEscuro] = React.useState(false);
  // Mensagem do rodapé: o que a página está fazendo.
  const [mensagem, setMensagem] = React.useState('Aguardando seleção...');

  /**
   * SAIR do sistema: se há usuário logado, o backend fecha a sessão e grava o
   * tempo de uso (POST /api/auth/logout; sendBeacon segue mesmo com a aba
   * fechando). Depois limpa o acesso local e tenta fechar a página; o navegador
   * só deixa fechar abas abertas por código, senão avisa para fechar.
   */
  const sair = () => {
    const token = localStorage.getItem('token_aut');
    if (token) {
      const corpo = new Blob([JSON.stringify({ token })], { type: 'application/json' });
      navigator.sendBeacon('http://localhost:5000/api/auth/logout', corpo);
    }
    logoutLogin(dispatch);
    window.close();
    setMensagem(token ? 'Sessão encerrada e tempo gravado. Pode fechar esta página.' : 'Pode fechar esta página.');
  };

  /**
   * Módulos do sistema. Só Visitante e Config têm rota hoje (routeList.tsx);
   * os outros aparecem desabilitados até existirem.
   */
  const modulos: (ItemMenu & { modulo: string })[] = [
    { id: 'visitante', modulo: 'Visitante', rotulo: 'Visitante', imagem: btnVisitante, onClick: () => navigate('/modulos/visitante') },
    { id: 'recepcao', modulo: 'Recepção', rotulo: 'Recepção', imagem: btnRecepcao, desabilitado: true },
    { id: 'design', modulo: 'Design', rotulo: 'Design', imagem: btnDesign, desabilitado: true },
    { id: 'producao', modulo: 'Produção', rotulo: 'Produção', imagem: btnProducao, desabilitado: true },
    { id: 'acabamento', modulo: 'Acabamento', rotulo: 'Acabamento', imagem: btnAcabamento, desabilitado: true },
    { id: 'expedicao', modulo: 'Expedição', rotulo: 'Expedição', imagem: btnExpedicao, desabilitado: true },
    { id: 'administracao', modulo: 'Administração', rotulo: 'Administração', imagem: btnAdministracao, desabilitado: true },
    { id: 'config', modulo: 'Config', rotulo: 'Config', imagem: btnConfig, onClick: () => navigate('/modulos/config') },
  ];

  /**
   * Quem abre o quê:
   * - usuário logado (senha): os módulos das suas permissões;
   * - chave-master: só o Config (e a Instalação), para conferir e corrigir dados.
   */
  const podeEntrar = (modulo: string) =>
    (state.logado && podeAbrir(state.permissoes, modulo)) || (state.ismaster && modulo === 'Config');

  /**
   * Itens de ACESSO do menu:
   * - usuário logado: o avatar; clicar mostra os dados dele;
   * - chave-master ativa: "Master"; clicar abre a janela para abortá-la;
   * - ninguém, com a instalação concluída: "Login", o acesso ao sistema.
   */
  const itensAcesso: ItemMenu[] = [];
  if (state.logado) {
    itensAcesso.push({
      id: 'usuario',
      rotulo: state.nomeuser || 'Meu perfil',
      imagem: state.id_img_user > 0 && state.img_svg_user ? state.img_svg_user : btnAvatar,
      onClick: () => setDadosUsuario(true),
    });
  }
  if (state.ismaster) {
    itensAcesso.push({ id: 'master', rotulo: 'Master (abortar)', imagem: btnMaster, onClick: () => setAbortarMaster(true) });
  } else if (!state.logado && instalacaoCompleta === true) {
    itensAcesso.push({ id: 'login', rotulo: 'Login', imagem: btnLogin, desabilitado: !liberado, onClick: () => navigate('/login-inst') });
  }
  const semAcesso = !state.ismaster && !state.logado;

  /**
   * Com a chave-master o menu tem a Instalação: o primeiro cadastro e, depois,
   * a correção dos dados gravados. Cadastro incompleto: módulos desabilitados.
   */
  const instalacao: ItemMenu = {
    id: 'instalacao',
    rotulo: 'Instalação',
    imagem: btnConfig,
    desabilitado: !liberado,
    onClick: () => navigate('/install/empresa'),
  };
  const itensMenu: ItemMenu[] = [
    ...(state.ismaster ? [instalacao] : []),
    // Com erro no banco, só o Config fica aberto, e só com a chave-master.
    ...modulos.map(({ modulo, ...item }) => {
      if (modulo === 'Config' && comErro && state.ismaster) return item;
      return incompleta || !liberado || !podeEntrar(modulo) ? { ...item, desabilitado: true } : item;
    }),
    ...itensAcesso,
    // Enquanto falta o cadastro inicial: o passo a passo da instalação.
    ...(incompleta
      ? [{ id: 'como-instalar', rotulo: 'Como instalar', imagem: btnAjuda, onClick: () => setAjudaInstalacao(true) }]
      : []),
  ];

  /** Tudo o que é específico desta página, num objeto só. */
  const config: ConfigPagina = {
    titulo: 'Home',
    logo: lgSistema,
    titleLogo: 'Sistema',
    titleAjuda: 'Ajuda da Home',
    onClickAjuda: () => setAjuda(true),
    itensMenu,
    // Home não tem Voltar nem Continuar. Sair = sair do sistema (fechar a página;
    // logado, grava o tempo de uso pelo logoff do backend).
    // Master só aparece com a chave-master ativa e faz o logoff dela.
    acoesRodape: [
      ...(state.ismaster
        ? [{ id: 'master', rotulo: 'Master', imagem: btnMaster, onClick: () => setAbortarMaster(true) }]
        : []),
      { id: 'sair', rotulo: 'Sair', imagem: btnSair, onClick: sair },
    ],
  };

  return (
    // O ThemeProvider fica FORA do layout para o tema pintar a página inteira.
    <ThemeProvider theme={temaEscuro ? dark : light}>
      <LayoutPadrao
        config={config}
        temaEscuro={temaEscuro}
        onAlternarTema={() => setTemaEscuro((anterior) => !anterior)}
        mensagem={
          verificacao.situacao === 'verificando'
            ? 'Verificando o sistema...'
            : comErro
              ? state.ismaster
                ? 'Sistema com erro: abra o Config para conferir.'
                : 'Sistema com erro: chame o administrador.'
              : incompleta && mensagem === 'Aguardando seleção...'
                ? primeiroAcesso
                  ? 'Primeiro acesso: abra o menu e escolha Instalação.'
                  : 'Sistema ainda não instalado: entre com a senha-master.'
                : instalacaoCompleta === true && semAcesso && mensagem === 'Aguardando seleção...'
                  ? 'Faça o Login para acessar o sistema.'
                  : mensagem
        }
      >
        <Saudacao>Bem-vindo à HOME.</Saudacao>
        {comErro && (
          <Alerta role="alert">
            <p>
              <strong>O sistema não passou na verificação e está bloqueado.</strong>
            </p>
            <ul>
              {verificacao.problemas.map((problema) => (
                <li key={problema}>{problema}</li>
              ))}
            </ul>
            <button type="button" onClick={verificacao.verificarDeNovo}>
              Verificar de novo
            </button>
          </Alerta>
        )}
        {slides.length > 0 ? (
          <>
            <FiltroSlides itens={slides} selecionado={filtro} onSelecionar={setFiltro} />
            {/* a key faz o carrossel recomeçar do primeiro ao trocar o filtro */}
            <CarrosselBanner key={filtro ?? 'todos'} itens={filtrarSlides(slides, filtro)} />
          </>
        ) : (
          <Saudacao role="status">
            {situacaoSlides === 'carregando' && 'Carregando os destaques...'}
            {situacaoSlides === 'erro' && 'Não foi possível carregar os destaques.'}
            {situacaoSlides === 'pronto' && 'Nenhum destaque para mostrar.'}
          </Saudacao>
        )}
      </LayoutPadrao>

      {/* Janelas de abertura: checagem e, se for o caso, sistema inoperante. */}
      {!state.ismaster && (
        <AvisosIniciais
          situacao={verificacao.situacao}
          relatorio={verificacao.relatorio}
          incompleta={incompleta}
        />
      )}

      {/* Ajuda da Home. */}
      {ajuda && (
        <PageModal
          ptop="1%"
          pwidth="80%"
          pheight="95%"
          imgbm={btnFechar}
          titbm="Fechar..."
          titulo="Help Conteúdo Home."
          onclose={() => setAjuda(false)}
        >
          <CardHlpHomePage
            heightpnl="62px"
            widthpnl="130px"
            imgpnl={lgSistema}
            titlepnl="Acesso ao Sistema de Gestão."
            onClickpnl={() => {}}
            onclosesair={() => setAjuda(false)}
          />
        </PageModal>
      )}

      {/* Passo a passo da instalação. */}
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

      {/* Abortar a chave-master: pede confirmação antes de sair do modo master. */}
      {abortarMaster && (
        <PageModal
          ptop="30%"
          pwidth="520px"
          pheight="310px"
          imgbm={btnFechar}
          titbm="Fechar..."
          titulo="Abortar Master."
          onclose={() => setAbortarMaster(false)}
        >
          <CardLogoffMaster
            pptop="300px"
            bordas="4px"
            pxheight="57px"
            pxwidth="65px"
            imgpnl={pnlMaster}
            onclickpnl={() => {}}
            open={true}
            titulo="Acesso Logo-off."
            msg="Confirme opção de Logoff."
            labelConfirm="SIM para Logoff."
            labelCancel="NÃO para Abortar."
            width="62%"
            height="120px"
            seconds={30}
            resetKey={1}
            onConfirm={() => {
              logoutMaster(dispatch);
              setAbortarMaster(false);
            }}
            onCancel={() => setAbortarMaster(false)}
            onClose={() => setAbortarMaster(false)}
          />
        </PageModal>
      )}

      {/* Dados sobre o usuário logado ("quem sou"). */}
      {dadosUsuario && (
        <PageModal
          ptop="1%"
          pwidth="80%"
          pheight="95%"
          imgbm={btnFechar}
          titbm="Fechar..."
          titulo="Meus dados."
          onclose={() => setDadosUsuario(false)}
        >
          <CardHlpBtnLoginModPage
            pminheight="130px"
            pwidth="150px"
            imgcardpage={state.id_img_user > 0 && state.img_svg_user ? state.img_svg_user : btnAvatar}
            onclosesair={() => setDadosUsuario(false)}
          />
        </PageModal>
      )}
    </ThemeProvider>
  );
};

export default Home;
