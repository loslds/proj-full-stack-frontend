// C:\repository\proj-full-stack-frontend\src\cards\CardHlpIncluirSlides.tsx
//
// Config → Ferramentas: inclusão automática de fotos e vídeos nos slides.
// Mostra os princípios, o que acontece no arranque e como fazer; o usuário
// informa a pasta e verifica o que será incluído. Abre em modo modal.

import React from 'react';
import styled from 'styled-components';
import api_adm from '@/api/api_adm';

import btnSair from '@/assets/defaults/btn/btn_def_c_sair.svg';

const CHAVE_PASTA = 'slides_pasta';

const Cartao = styled.article`
  box-sizing: border-box;
  max-width: 760px;
  margin: 0 auto;
  padding: 20px;
  line-height: 1.5;
  text-align: left;

  h2,
  h3 {
    margin: 16px 0 6px;
    text-align: center;
  }

  label {
    display: block;
    margin-top: 16px;
    font-weight: 600;
  }

  input {
    box-sizing: border-box;
    width: 100%;
    padding: 10px;
    font-size: 15px;
    color: ${({ theme }) => theme.colors.textColor};
    background: ${({ theme }) => theme.colors.backgroundColor};
    border: 2px solid ${({ theme }) => theme.colors.borderColor};
    border-radius: 6px;
  }
`;

const Botoes = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;

  button {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 40px;
    padding: 6px 24px;
    cursor: pointer;
    color: ${({ theme }) => theme.colors.textColor};
    background: ${({ theme }) => theme.colors.backgroundColor};
    border: 2px solid ${({ theme }) => theme.colors.borderColor};
    border-radius: 6px;
  }

  button:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.hoverColor};
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  img {
    width: 25px;
    height: 25px;
  }
`;

const Resultado = styled.section`
  margin-top: 16px;
  padding: 12px;
  border: 2px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 6px;
  overflow-wrap: anywhere;
`;

interface AnalisePasta {
  videos: number;
  imagens: number;
  pares: number;
  slides: number;
  totalMB: number;
  ignorados: number;
  recusados: { arquivo: string; motivo: string }[];
  repetidos: { arquivo: string; igualA: string }[];
  renomeados: { arquivo: string; nome: string }[];
}

/** Mensagem que o servidor mandou, quando houver. */
const mensagemDoErro = (erro: unknown): string => {
  const resposta = (erro as { response?: { data?: { message?: string } } }).response;
  return resposta?.data?.message ?? 'Não foi possível verificar a pasta.';
};

interface CardHlpIncluirSlidesProps {
  onFechar: () => void;
}

export const CardHlpIncluirSlides: React.FC<CardHlpIncluirSlidesProps> = ({ onFechar }) => {
  const [caminho, setCaminho] = React.useState(() => localStorage.getItem(CHAVE_PASTA) ?? '');
  const [analise, setAnalise] = React.useState<AnalisePasta | null>(null);
  const [aviso, setAviso] = React.useState('');
  const [lendo, setLendo] = React.useState(false);

  const [incluindo, setIncluindo] = React.useState(false);

  const incluir = async () => {
    setIncluindo(true);
    setAnalise(null);
    setAviso('Incluindo... pode levar alguns minutos. Não feche o sistema.');
    try {
      const { data } = await api_adm.post<{ dados: { incluidos: number; erros: string[] } }>(
        '/slides-pasta/incluir',
        { caminho },
      );
      const { incluidos, erros } = data.dados;
      setAviso(
        `${incluidos} slides incluídos.` +
          (erros.length ? ` ${erros.length} com erro; o primeiro: ${erros[0]}` : ''),
      );
    } catch (erro) {
      setAviso(mensagemDoErro(erro));
    } finally {
      setIncluindo(false);
    }
  };

  const verificar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLendo(true);
    setAviso('');
    setAnalise(null);
    try {
      const { data } = await api_adm.post<{ dados: AnalisePasta }>('/slides-pasta/analisar', {
        caminho,
      });
      localStorage.setItem(CHAVE_PASTA, caminho);
      setAnalise(data.dados);
    } catch (erro) {
      setAviso(mensagemDoErro(erro));
    } finally {
      setLendo(false);
    }
  };

  return (
    <Cartao>
      <h2>Inclusão automática de fotos e vídeos</h2>

      <h3>Princípios</h3>
      <ul>
        <li>Aceita vídeos .mp4 de até 20 MB e fotos .jpg, .jpeg, .png ou .webp de até 5 MB.</li>
        <li>A pasta é lida com todas as subpastas. Os seus arquivos não são alterados: são copiados.</li>
        <li>A descrição do slide é o nome original do arquivo.</li>
        <li>Foto e vídeo com o mesmo nome formam um só slide.</li>
        <li>Arquivo igual a outro (ou já incluído) não entra duas vezes.</li>
        <li>Mesmo nome com conteúdo diferente: o sistema acrescenta um número ao nome.</li>
        <li>Os slides ficam ligados à empresa cadastrada.</li>
      </ul>

      <h3>O que acontece no arranque</h3>
      <ul>
        <li>Na apresentação, o vídeo toca sem som e para em 15 segundos; a foto fica 5 segundos.</li>
        <li>Quando a empresa tiver os próprios slides, eles substituirão os slides default.</li>
      </ul>

      <h3>Como fazer</h3>
      <ol>
        <li>Dê a cada arquivo o nome que quer ver na descrição.</li>
        <li>Escreva abaixo o caminho da pasta, no computador onde o sistema está instalado.</li>
        <li>Clique em Verificar pasta e confira o que será incluído e o que foi recusado.</li>
        <li>Clique em Incluir.</li>
      </ol>

      <form onSubmit={verificar}>
        <label htmlFor="pasta-slides">Pasta das fotos e vídeos</label>
        <input
          id="pasta-slides"
          value={caminho}
          onChange={(e) => {
            setCaminho(e.target.value);
            setAnalise(null);
          }}
          placeholder="D:\Minhas fotos e vídeos"
        />

        {aviso && <Resultado role="alert">{aviso}</Resultado>}

        {analise && (
          <Resultado>
            <b>{analise.slides} slides</b>: {analise.videos} vídeos, {analise.imagens} fotos,{' '}
            {analise.pares} com foto e vídeo juntos. Total de {analise.totalMB} MB.
            <br />
            Outros arquivos ignorados: {analise.ignorados}.
            {analise.repetidos.length > 0 && (
              <details>
                <summary>{analise.repetidos.length} repetidos, não entram (ver quais)</summary>
                <ul>
                  {analise.repetidos.map((r) => (
                    <li key={r.arquivo}>
                      {r.arquivo} é igual a {r.igualA}
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {analise.renomeados.length > 0 && (
              <details>
                <summary>{analise.renomeados.length} com o nome ajustado (ver quais)</summary>
                <ul>
                  {analise.renomeados.map((r) => (
                    <li key={r.arquivo}>
                      {r.arquivo} entra como "{r.nome}"
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {analise.recusados.length > 0 && (
              <details>
                <summary>{analise.recusados.length} recusados (ver quais)</summary>
                <ul>
                  {analise.recusados.map((r) => (
                    <li key={r.arquivo}>
                      {r.arquivo}: {r.motivo}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </Resultado>
        )}

        <Botoes>
          <button type="submit" disabled={lendo || incluindo || !caminho.trim()}>
            {lendo ? 'Verificando...' : 'Verificar pasta'}
          </button>
          <button type="button" onClick={incluir} disabled={incluindo || !analise?.slides}>
            {incluindo ? 'Incluindo...' : 'Incluir'}
          </button>
          <button type="button" onClick={onFechar} disabled={incluindo}>
            <img src={btnSair} alt="" />
            Sair
          </button>
        </Botoes>
      </form>
    </Cartao>
  );
};
