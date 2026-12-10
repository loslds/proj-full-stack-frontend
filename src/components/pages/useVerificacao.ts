// C:\repository\proj-full-stack-frontend\src\components\pages\useVerificacao.ts
//
// Verificação do sistema ao abrir: o backend confere o banco e as tabelas
// (GET /api/system/health). Com erro, a Home não libera o uso.
// O resultado também vai para o contexto (initsys e chkdb).

import React from 'react';
import api from '@/api/api';
import { useAcessoContext } from '@/components/contexts/ContextAcesso';
import type { SystemHealthResult } from '@/types/SystemHealth';

export type SituacaoSistema = 'verificando' | 'ok' | 'erro';

export function useVerificacao() {
  const { dispatch } = useAcessoContext();
  const [resultado, setResultado] = React.useState<{ situacao: SituacaoSistema; problemas: string[] }>({
    situacao: 'verificando',
    problemas: [],
  });
  const [tentativa, setTentativa] = React.useState(0);
  // O que o servidor conferiu, linha a linha (janela de checagem).
  const [relatorio, setRelatorio] = React.useState<string[]>(['Iniciando verificação do sistema...']);

  React.useEffect(() => {
    const controle = new AbortController();

    const concluir = (problemas: string[]) => {
      const ok = problemas.length === 0;
      setResultado({ situacao: ok ? 'ok' : 'erro', problemas });
      dispatch({ type: 'initsys', payload: ok });
      dispatch({ type: 'chkdb', payload: ok });
    };

    api
      .get<SystemHealthResult>('/system/health', { signal: controle.signal })
      .then(({ data }) => {
        setRelatorio([
          `🗄️ Database: ${data.database}`,
          `📦 Tabelas encontradas: ${data.existingTables.length}`,
          data.missingTables.length > 0
            ? `⚠️ Tabelas ausentes: ${data.missingTables.join(', ')}`
            : '✅ Todas as tabelas necessárias estão presentes.',
          '— Detalhes das tabelas —',
          ...(data.steps ?? []).map((passo) => passo.message),
        ]);
        const faltando = data.missingTables.map((tabela) => `Tabela ausente: ${tabela}`);
        concluir(data.success && faltando.length === 0 ? [] : faltando.length ? faltando : ['O banco de dados não passou na verificação.']);
      })
      .catch(() => {
        if (controle.signal.aborted) return;
        const aviso = 'O servidor não respondeu: não foi possível verificar o banco de dados.';
        setRelatorio([`❌ ${aviso}`]);
        concluir([aviso]);
      });

    return () => controle.abort();
  }, [tentativa, dispatch]);

  const verificarDeNovo = () => {
    setResultado({ situacao: 'verificando', problemas: [] });
    setTentativa((n) => n + 1);
  };

  return { ...resultado, relatorio, verificarDeNovo };
}
