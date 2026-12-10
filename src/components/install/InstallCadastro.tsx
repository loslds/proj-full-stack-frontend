// Instalação, tela 2: o cadastro da pessoa responsável pela nova empresa.

import React from 'react';

import { TelaInstalacao } from './TelaInstalacao';
import { CamposContato } from './CamposContato';
import { contatoVazio, type CadastroInicial, type DadosResponsavel } from './tipos';

const InstallCadastro: React.FC = () => {
  const [dados, setDados] = React.useState<DadosResponsavel>({ ...contatoVazio, nome: '', fantasy: '' });
  const [alterada, setAlterada] = React.useState(false);

  const carregar = React.useCallback(
    (d: CadastroInicial) => setDados((atual) => ({ ...atual, ...d.cadastro })),
    [],
  );

  const mudar = (m: Partial<DadosResponsavel>) => {
    setDados((a) => ({ ...a, ...m }));
    setAlterada(true);
  };

  return (
    <TelaInstalacao
      etapa="cadastro"
      subtitulo="Cadastramento da nova Empresa"
      onCarregar={carregar}
      montarCorpo={() => dados}
      alterada={alterada}
      onEnviado={() => setAlterada(false)}
    >
      {() => (
        <>
          <label>
            Nome completo do responsável *
            <input required minLength={3} maxLength={60} value={dados.nome} onChange={(e) => mudar({ nome: e.target.value })} />
          </label>
          <label>
            Apelido *
            <input required minLength={2} maxLength={60} value={dados.fantasy} onChange={(e) => mudar({ fantasy: e.target.value })} />
          </label>
          <label>
            CPF (deixe vazio se for o mesmo da empresa)
            <input inputMode="numeric" maxLength={14} value={dados.documento} onChange={(e) => mudar({ documento: e.target.value })} />
          </label>
          <CamposContato dados={dados} onMudar={mudar} />
        </>
      )}
    </TelaInstalacao>
  );
};

export default InstallCadastro;
