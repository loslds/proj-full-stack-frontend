// C:\repository\proj-full-stack-frontend\src\components\pages\useSlidesHome.ts
//
// Busca no backend os slides do carrossel da Home e os converte para o
// formato do CarrosselBanner. O backend devolve os slides da empresa; se ela
// ainda não tiver nenhum, os padrão.

import React from 'react';
import api from '@/api/api';
import type { ItemCarrossel } from '@/layoutpadrao';

interface SlideApi {
  id: number;
  nome: string;
  descricao: string;
  url_video: string;
  url_imagem: string;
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
      .get<{ slides: SlideApi[] }>('/slides/apresentacao', {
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
