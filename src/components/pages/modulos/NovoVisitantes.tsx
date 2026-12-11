// C:\repository\proj-full-stack-frontend\src\components\pages\modulos\NovoVisitantes.tsx
//
// Página dos VISITANTES (rota "/novo-visitantes"), no LayoutPadrao.
// Aberta sem login. O botão Sobre abre o CardHlpSobre.

import React from 'react';
import { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';

import light from '@/themes/light';
import dark from '@/themes/dark';
import { CardHlpSobre } from '@/cards/CardHlpSobre';
import { JanelaModal, LayoutPadrao } from '@/layoutpadrao';
import type { ConfigPagina } from '@/layoutpadrao';

import lgVisitante from '@/assets/defaults/lg/lg_def_mod_visitante.svg';
import btnVoltar from '@/assets/defaults/btn/btn_def_c_voltar.svg';
import btnSobre from '@/assets/defaults/btn/btn_def_mod_c_visitantes.svg';

const NovoVisitantes: React.FC = () => {
  const navigate = useNavigate();
  // Tema da página: o Switch do cabeçalho alterna entre claro e escuro.
  const [temaEscuro, setTemaEscuro] = React.useState(false);
  // Mensagem do rodapé: o que a página está fazendo.
  const [mensagem, setMensagem] = React.useState('Aguardando seleção...');

  const [mostrarSobre, setMostrarSobre] = React.useState(false);

  const abrirSobre = () => {
    setMostrarSobre(true);
    setMensagem('Sobre o sistema.');
  };
  const fecharSobre = () => {
    setMostrarSobre(false);
    setMensagem('Aguardando seleção...');
  };

  const config: ConfigPagina = {
    titulo: 'Visitantes',
    logo: lgVisitante,
    titleLogo: 'Visitantes',
    itensMenu: [
      { id: 'sobre', rotulo: 'Sobre', imagem: btnSobre, onClick: abrirSobre },
    ],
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
        {mostrarSobre && (
          <JanelaModal titulo="Sobre o sistema" onFechar={fecharSobre}>
            <CardHlpSobre onFechar={fecharSobre} />
          </JanelaModal>
        )}
      </LayoutPadrao>
    </ThemeProvider>
  );
};

export default NovoVisitantes;
