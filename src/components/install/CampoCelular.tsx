// C:\repository\proj-full-stack-frontend\src\components\install\CampoCelular.tsx
//
// Celular com máscara. Com WhatsApp marcado aparece a lista de países
// (bandeira e DDI); o padrão é o Brasil.
// O valor guardado: Brasil = só os números ("11999998888");
// outro país = "+" DDI e número ("+351912345678").

import React from 'react';
import api from '@/api/api';
import { mascaraBrasil } from './mascaraCelular';
import { Lista, LinhaCelular, BotaoPais } from './estilos';

interface Pais {
  sigla: string;
  nome: string;
  ddi: string;
  principal: boolean;
}

const BRASIL: Pais = { sigla: 'BR', nome: 'Brasil', ddi: '55', principal: true };
const bandeira = (sigla: string) => `http://localhost:5000/api/paises/bandeiras/${sigla}.svg`;
const semAcento = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

interface Props {
  valor: string;
  comPais: boolean;
  onMudar: (valor: string) => void;
}

export const CampoCelular: React.FC<Props> = ({ valor, comPais, onMudar }) => {
  const [paises, setPaises] = React.useState<Pais[]>([BRASIL]);
  const [escolhido, setEscolhido] = React.useState('');
  const [aberta, setAberta] = React.useState(false);
  const [busca, setBusca] = React.useState('');
  const entrada = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const controle = new AbortController();
    api
      .get<{ paises: Pais[] }>('/paises', { signal: controle.signal })
      .then(({ data }) => setPaises(data.paises))
      .catch(() => undefined);
    return () => controle.abort();
  }, []);

  // O país sai do valor ("+DDI..."); entre países de mesmo DDI vale o escolhido.
  const estrangeiro = valor.startsWith('+');
  const numeros = valor.replace(/\D/g, '');
  const marcado = paises.find((p) => p.sigla === escolhido);
  const pais =
    (estrangeiro
      ? marcado && numeros.startsWith(marcado.ddi)
        ? marcado
        : paises
            .filter((p) => numeros.startsWith(p.ddi))
            .sort((a, b) => b.ddi.length - a.ddi.length || Number(b.principal) - Number(a.principal))[0]
      : comPais && marcado && !numeros
        ? marcado
        : undefined) ?? BRASIL;

  const doBrasil = pais.sigla === 'BR';
  const nacional = estrangeiro ? numeros.slice(pais.ddi.length) : numeros;
  const montar = (p: Pais, n: string) => (!n ? '' : p.sigla === 'BR' ? n.slice(0, 11) : `+${p.ddi}${n}`.slice(0, 16));
  const mostrado = doBrasil ? mascaraBrasil(nacional) : nacional;

  const digitar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const campo = e.target;
    // quantos números havia antes do cursor, para ele não pular para o fim
    const antes = campo.value.slice(0, campo.selectionStart ?? campo.value.length).replace(/\D/g, '').length;
    const novo = campo.value.replace(/\D/g, '').slice(0, doBrasil ? 11 : 15 - pais.ddi.length);
    setEscolhido(pais.sigla);
    onMudar(montar(pais, novo));
    requestAnimationFrame(() => {
      const texto = entrada.current?.value ?? '';
      let posicao = 0;
      for (let vistos = 0; posicao < texto.length && vistos < antes; posicao++) {
        if (/\d/.test(texto[posicao])) vistos++;
      }
      entrada.current?.setSelectionRange(posicao, posicao);
    });
  };

  const escolher = (p: Pais) => {
    setEscolhido(p.sigla);
    onMudar(montar(p, nacional));
    setAberta(false);
    setBusca('');
    entrada.current?.focus();
  };

  const termo = semAcento(busca.trim().replace(/^\+/, ''));
  const filtrados = paises.filter((p) => !termo || semAcento(p.nome).includes(termo) || p.ddi.startsWith(termo));

  return (
    <div className="campo">
      <label htmlFor="celular">Celular com DDD *</label>
      <LinhaCelular>
        {comPais && (
          <BotaoPais
            type="button"
            aria-haspopup="listbox"
            aria-expanded={aberta}
            aria-label={`País: ${pais.nome}, +${pais.ddi}`}
            title={pais.nome}
            onClick={() => setAberta((a) => !a)}
          >
            <img src={bandeira(pais.sigla)} alt="" /> +{pais.ddi} ▾
          </BotaoPais>
        )}
        <input
          id="celular"
          ref={entrada}
          required
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={doBrasil ? '(11) 9 9999-8888' : 'número com o código de área'}
          pattern={doBrasil ? '\\(\\d{2}\\) \\d \\d{4}-\\d{4}' : '\\d{6,}'}
          title={doBrasil ? 'Complete o número: (11) 9 9999-8888' : 'Ao menos 6 números'}
          value={mostrado}
          onChange={digitar}
        />
      </LinhaCelular>
      {comPais && aberta && (
        <Lista onKeyDown={(e) => e.key === 'Escape' && setAberta(false)}>
          <input
            autoFocus
            aria-label="Procurar país"
            placeholder="Procurar país ou DDI"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter') return;
              e.preventDefault(); // o Enter aqui não envia o formulário
              if (filtrados[0]) escolher(filtrados[0]);
            }}
          />
          <ul role="listbox" aria-label="Países">
            {filtrados.map((p) => (
              <li key={p.sigla} role="option" aria-selected={p.sigla === pais.sigla}>
                <button type="button" onClick={() => escolher(p)}>
                  <img src={bandeira(p.sigla)} alt="" loading="lazy" /> {p.nome} <small>+{p.ddi}</small>
                </button>
              </li>
            ))}
          </ul>
        </Lista>
      )}
    </div>
  );
};
