// Andamento do primeiro cadastro, na horizontal, no alto do conteúdo:
//   (empresa) ▬▬▬ (cadastro) ▬▬▬ (login)
// Azul claro = falta; verde claro = gravado. Só mostra, não clica.

import React from 'react';
import { Andamento, Barra, Marco } from './estilos';
import { ETAPAS, type Etapa } from './tipos';

import imgEmpresa from '@/assets/defaults/btn/btn_def_tab_c_empresas.svg';
import imgCadastro from '@/assets/defaults/btn/btn_def_tab_c_cadastros.svg';
import imgLogin from '@/assets/defaults/btn/btn_def_ope_c_login.svg';

const IMAGENS: Record<Etapa, string> = {
  empresa: imgEmpresa,
  cadastro: imgCadastro,
  usuario: imgLogin,
};

interface Props {
  atual: Etapa;
  feitas: Record<Etapa, boolean>;
}

export const PassosInstalacao: React.FC<Props> = ({ atual, feitas }) => (
  <Andamento aria-label="Andamento do cadastro">
    {ETAPAS.map((etapa, i) => {
      const situacao = `${etapa.rotulo}: ${feitas[etapa.id] ? 'gravado' : 'falta'}`;
      return (
        <React.Fragment key={etapa.id}>
          {/* a barra antes da imagem fica verde quando a etapa anterior foi gravada */}
          {i > 0 && <Barra aria-hidden="true" $feito={feitas[ETAPAS[i - 1].id]} />}
          <Marco
            $feito={feitas[etapa.id]}
            $atual={atual === etapa.id}
            title={situacao}
            aria-current={atual === etapa.id ? 'step' : undefined}
          >
            <img src={IMAGENS[etapa.id]} alt={situacao} />
          </Marco>
        </React.Fragment>
      );
    })}
  </Andamento>
);
