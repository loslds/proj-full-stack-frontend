// C:\repository\proj-full-stack-frontend\src\components\pages\HomeNova.tsx
//
// HOME PILOTO da nova cara do sistema (branch nova-ui).
// Serve para validar o LayoutPadrao antes de migrar as outras páginas.
// A Home antiga (Home.tsx) continua intacta na rota "/".

import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';

import { useAcessoContext } from '@/components/contexts/ContextAcesso';
import { logoutMaster } from '@/components/contexts/helpers/logoutMaster';
import { logoutLogin } from '@/components/contexts/helpers/logoutLogin';
import { PageModal } from './PageModal';
import { CardLogoffMaster } from '@/cards/CardLogoffMaster';
import { CardHlpBtnLoginModPage } from '@/cards/CardHlpBtnLoginModPage';

import light from '@/themes/light';
import dark from '@/themes/dark';
import { LayoutPadrao, CarrosselBanner } from '@/layoutpadrao';
import type { ConfigPagina, ImagemCarrossel, ItemMenu } from '@/layoutpadrao';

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
import btnAvatar from '@/assets/defaults/btn/btn_def_q_avatar.svg';
import btnMaster from '@/assets/defaults/btn/btn_def_q_master.svg';
import btnFechar from '@/assets/defaults/btn/btn_def_q_close.svg';
import pnlMaster from '@/assets/defaults/pnl/pnl_def_ope_master.svg';

// ------------------------------------------------------------
// Estilo do conteúdo desta página (cores só pelo tema)
// ------------------------------------------------------------

const Saudacao = styled.p`
  margin: 0 0 16px;
`;

/**
 * Imagens TEMPORÁRIAS só para ver o carrossel. Cada uma é um SVG gerado aqui
 * mesmo. Depois esta lista vem do backend (imagens da empresa, sorteadas).
 */
const slideTemporario = (n: number, cor1: string, cor2: string): ImagemCarrossel => {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="500" viewBox="0 0 1600 500">` +
    `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${cor1}"/><stop offset="1" stop-color="${cor2}"/>` +
    `</linearGradient></defs><rect width="1600" height="500" fill="url(#g)"/>` +
    `<text x="800" y="270" font-family="sans-serif" font-size="72" fill="#fff" text-anchor="middle">Imagem ${n} (temporária)</text>` +
    `</svg>`;
  return { id: n, url: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, legenda: `Legenda da imagem ${n}` };
};

const IMAGENS_TEMPORARIAS: ImagemCarrossel[] = [
  slideTemporario(1, '#b3261e', '#5c1410'),
  slideTemporario(2, '#1f5fa8', '#0c2a4d'),
  slideTemporario(3, '#2e7d32', '#103d13'),
  slideTemporario(4, '#6a4c93', '#2c1d45'),
];

// ------------------------------------------------------------
// Página
// ------------------------------------------------------------

const HomeNova: React.FC = () => {
  const navigate = useNavigate();
  // Estado de acesso do sistema (login e chave-master), vindo do AcessoProvider.
  const { state, dispatch } = useAcessoContext();
  // Janelas: abortar a chave-master e dados do usuário logado.
  const [abortarMaster, setAbortarMaster] = React.useState(false);
  const [dadosUsuario, setDadosUsuario] = React.useState(false);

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
  const modulos: ItemMenu[] = [
    { id: 'visitante', rotulo: 'Visitante', imagem: btnVisitante, onClick: () => navigate('/modulos/visitante') },
    { id: 'recepcao', rotulo: 'Recepção', imagem: btnRecepcao, desabilitado: true },
    { id: 'design', rotulo: 'Design', imagem: btnDesign, desabilitado: true },
    { id: 'producao', rotulo: 'Produção', imagem: btnProducao, desabilitado: true },
    { id: 'acabamento', rotulo: 'Acabamento', imagem: btnAcabamento, desabilitado: true },
    { id: 'expedicao', rotulo: 'Expedição', imagem: btnExpedicao, desabilitado: true },
    { id: 'administracao', rotulo: 'Administração', imagem: btnAdministracao, desabilitado: true },
    { id: 'config', rotulo: 'Config', imagem: btnConfig, onClick: () => navigate('/modulos/config') },
  ];

  /**
   * Item de ACESSO do menu: muda conforme o estado do sistema.
   * - chave-master ativa: aparece "Master"; clicar abre a janela para abortá-la
   *   (o Login some enquanto a master estiver ativa);
   * - usuário logado: o Login dá lugar ao avatar; clicar mostra os dados dele;
   * - senão: "Login", que leva à página de login.
   */
  const itemAcesso: ItemMenu = state.ismaster
    ? { id: 'master', rotulo: 'Master (abortar)', imagem: btnMaster, onClick: () => setAbortarMaster(true) }
    : state.logado
      ? {
          id: 'usuario',
          rotulo: state.nomeuser || 'Meu perfil',
          imagem: state.id_img_user > 0 && state.img_svg_user ? state.img_svg_user : btnAvatar,
          onClick: () => setDadosUsuario(true),
        }
      : { id: 'login', rotulo: 'Login', imagem: btnLogin, onClick: () => navigate('/login') };

  /** Tudo o que é específico desta página, num objeto só. */
  const config: ConfigPagina = {
    titulo: 'Home',
    logo: lgSistema,
    titleLogo: 'Sistema',
    titleAjuda: 'Ajuda da Home',
    onClickAjuda: () => setMensagem('Ajuda da Home: escolha um módulo no menu.'),
    itensMenu: [...modulos, itemAcesso],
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
        mensagem={mensagem}
      >
        <Saudacao>Bem-vindo à HOME.</Saudacao>
        <CarrosselBanner imagens={IMAGENS_TEMPORARIAS} />
      </LayoutPadrao>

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

export default HomeNova;
