// Telefone, e-mail e endereço: iguais na Empresa e no Cadastro.

import React from 'react';
import api_adm from '@/api/api_adm';
import { CampoCelular } from './CampoCelular';
import type { Contato } from './tipos';

interface Props {
  dados: Contato;
  emailObrigatorio?: boolean;
  onMudar: (mudanca: Partial<Contato>) => void;
}

interface Item {
  id: number;
  nome: string;
}

export const CamposContato: React.FC<Props> = ({ dados, emailObrigatorio, onMudar }) => {
  const [estados, setEstados] = React.useState<Item[]>([]);
  const [cidades, setCidades] = React.useState<Item[]>([]);

  React.useEffect(() => {
    const controle = new AbortController();
    api_adm
      .get<{ estados: Item[] }>('/estados', { signal: controle.signal })
      .then(({ data }) => setEstados(data.estados))
      .catch(() => setEstados([]));
    return () => controle.abort();
  }, []);

  React.useEffect(() => {
    if (!dados.id_estados) {
      setCidades([]);
      return;
    }
    const controle = new AbortController();
    api_adm
      .get<{ cidades: Item[] }>(`/cidades/estado/${dados.id_estados}`, { signal: controle.signal })
      .then(({ data }) => setCidades(data.cidades))
      .catch(() => setCidades([]));
    return () => controle.abort();
  }, [dados.id_estados]);

  return (
    <>
      <CampoCelular valor={dados.celular} comPais={dados.tem_whatsapp} onMudar={(celular) => onMudar({ celular })} />
      <label className="marcar">
        <input type="checkbox" checked={dados.tem_whatsapp} onChange={(e) =>
            onMudar({
              tem_whatsapp: e.target.checked,
              // sem WhatsApp não há escolha de país: um número de fora é apagado
              ...(!e.target.checked && dados.celular.startsWith('+') && { celular: '' }),
            })
          } />
        Este número tem WhatsApp
      </label>
      <label>
        E-mail{emailObrigatorio && ' *'}
        <input
          type="email"
          autoCapitalize="none"
          spellCheck={false}
          required={emailObrigatorio}
          value={dados.email}
          onChange={(e) => onMudar({ email: e.target.value.toLowerCase() })}
        />
      </label>
      <label>
        CEP
        <input inputMode="numeric" maxLength={9} value={dados.cep} onChange={(e) => onMudar({ cep: e.target.value })} />
      </label>
      <label>
        Endereço (rua e número)
        <input maxLength={200} value={dados.endereco} onChange={(e) => onMudar({ endereco: e.target.value })} />
      </label>
      <label>
        Complemento
        <input maxLength={200} value={dados.complemento} onChange={(e) => onMudar({ complemento: e.target.value })} />
      </label>
      <label>
        Bairro
        <input maxLength={100} value={dados.bairro} onChange={(e) => onMudar({ bairro: e.target.value })} />
      </label>
      <label>
        Estado
        <select value={dados.id_estados} onChange={(e) => onMudar({ id_estados: Number(e.target.value), id_cidades: 0 })}>
          <option value={0}>Escolha...</option>
          {estados.map((e) => (
            <option key={e.id} value={e.id}>{e.nome}</option>
          ))}
        </select>
      </label>
      <label>
        Cidade
        <select value={dados.id_cidades} onChange={(e) => onMudar({ id_cidades: Number(e.target.value) })}>
          <option value={0}>Escolha...</option>
          {cidades.map((c) => (
            <option key={c.id} value={c.id}>{c.nome}</option>
          ))}
        </select>
      </label>
    </>
  );
};
