// C:\repository\proj-full-stack-frontend\src\components\pages\useSlidesHome.ts
//
// Busca no backend os slides do carrossel da Home e os converte para o
// formato do CarrosselBanner. Hoje traz os slides PADRÃO (id_empresas = 0),
// ativos; quando houver empresa definida na Home, passa a pedir os dela.

import React from 'react';
import api from '@/api/api';
import type { ItemCarrossel } from '@/layoutpadrao';

interface SlideApi {
  id: number;
  nome: string;
  descricao: string;
  url_video: string;
  url_imagem: string;
  duracao_s: number;
}

export type SituacaoSlides = 'carregando' | 'pronto' | 'erro';

/** Os arquivos são servidos pelo backend, fora do prefixo /api. */
const enderecoArquivo = (url: string) =>
  url
    ? new URL(url, new URL(api.defaults.baseURL ?? '/', window.location.href)).href
    : undefined;

export function useSlidesHome() {
  const [itens, setItens] = React.useState<ItemCarrossel[]>([]);
  const [situacao, setSituacao] = React.useState<SituacaoSlides>('carregando');

  React.useEffect(() => {
    const controle = new AbortController();

    api
      .get<{ slides: SlideApi[] }>('/slides/search', {
        params: { id_empresas: 0, ativo: 1 },
        signal: controle.signal,
      })
      .then(({ data }) => {
        setItens(
          data.slides
            .filter((s) => s.url_video || s.url_imagem)
            .map((s) => ({
              id: s.id,
              titulo: s.nome,
              descricao: s.descricao,
              video: enderecoArquivo(s.url_video),
              imagem: enderecoArquivo(s.url_imagem),
              duracaoMs: s.duracao_s * 1000,
            })),
        );
        setSituacao('pronto');
      })
      .catch(() => {
        if (!controle.signal.aborted) setSituacao('erro');
      });

    return () => controle.abort();
  }, []);

  return { itens, situacao };
}
