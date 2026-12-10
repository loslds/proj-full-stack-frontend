// Instalação, tela 1: a nova empresa.

import React from 'react';
import api_adm from '@/api/api_adm';

import { TelaInstalacao } from './TelaInstalacao';
import { CamposContato } from './CamposContato';
import { CampoImagem } from './CampoImagem';
import { contatoVazio, type CadastroInicial, type DadosEmpresa } from './tipos';

const InstallEmpresa: React.FC = () => {
  const [dados, setDados] = React.useState<DadosEmpresa>({
    ...contatoVazio, id_pessoas: 0, nome: '', fantasy: '', logo: '', logo_atual: '',
  });
  const [alterada, setAlterada] = React.useState(false);
  const [tipos, setTipos] = React.useState<{ id: number; sigla: string }[]>([]);

  React.useEffect(() => {
    const controle = new AbortController();
    api_adm
      .get<{ pessoas: { id: number; sigla: string }[] }>('/pessoas', { signal: controle.signal })
      .then(({ data }) => setTipos(data.pessoas.filter((p) => p.id > 0)))
      .catch(() => setTipos([]));
    return () => controle.abort();
  }, []);

  const carregar = React.useCallback(
    (d: CadastroInicial) => setDados((atual) => ({ ...atual, ...d.empresa })),
    [],
  );

  const mudar = (m: Partial<DadosEmpresa>) => {
    setDados((a) => ({ ...a, ...m }));
    setAlterada(true);
  };

  const pessoaFisica = tipos.find((t) => t.id === dados.id_pessoas)?.sigla === 'PF';

  return (
    <TelaInstalacao
      etapa="empresa"
      subtitulo="Criação da nova Empresa"
      onCarregar={carregar}
      montarCorpo={() => dados}
      alterada={alterada}
      onEnviado={() => {
        setDados((a) => ({ ...a, logo: '' }));
        setAlterada(false);
      }}
    >
      {() => (
        <>
          <label>
            Pessoa *
            <select required value={dados.id_pessoas || ''} onChange={(e) => mudar({ id_pessoas: Number(e.target.value) })}>
              <option value="">Escolha...</option>
              {tipos.map((t) => (
                <option key={t.id} value={t.id}>{t.sigla === 'PF' ? 'Física (PF)' : 'Jurídica (PJ)'}</option>
              ))}
            </select>
          </label>
          <label>
            Nome (razão social) *
            <input required minLength={3} maxLength={60} value={dados.nome} onChange={(e) => mudar({ nome: e.target.value })} />
          </label>
          <label>
            Nome fantasia *
            <input required minLength={2} maxLength={60} value={dados.fantasy} onChange={(e) => mudar({ fantasy: e.target.value })} />
          </label>
          <label>
            {pessoaFisica ? 'CPF *' : 'CNPJ *'}
            <input required inputMode="numeric" maxLength={18} value={dados.documento} onChange={(e) => mudar({ documento: e.target.value })} />
          </label>
          <CamposContato dados={dados} emailObrigatorio onMudar={mudar} />
          <CampoImagem rotulo="Logo da empresa" svg={dados.logo || dados.logo_atual} onEscolher={(logo) => mudar({ logo })} />
        </>
      )}
    </TelaInstalacao>
  );
};

export default InstallEmpresa;
