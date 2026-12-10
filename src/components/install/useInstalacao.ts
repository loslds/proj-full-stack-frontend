// C:\repository\proj-full-stack-frontend\src\components\install\useInstalacao.ts
//
// Pergunta ao backend se o cadastro de instalação está COMPLETO
// (empresa -> funcionário -> usuário com acesso).
// null = ainda não se sabe (carregando ou backend fora do ar).

import React from 'react';
import api from '@/api/api';

export function useInstalacao() {
  const [completa, setCompleta] = React.useState<boolean | null>(null);

  React.useEffect(() => {
    const controle = new AbortController();

    api
      .get<{ completa: boolean }>('/system/instalacao', { signal: controle.signal })
      .then(({ data }) => setCompleta(data.completa))
      .catch(() => {
        if (!controle.signal.aborted) setCompleta(null);
      });

    return () => controle.abort();
  }, []);

  return completa;
}
