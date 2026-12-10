// C:\repository\proj-full-stack-frontend\src\components\SoMaster.tsx
//
// Tela acima dos módulos: só com a chave-master. Sem ela (inclusive digitando o
// endereço direto) volta para a Home.

import React from 'react';
import { Navigate } from 'react-router-dom';

import { useAcessoContext } from './contexts/ContextAcesso';

export const SoMaster: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { state } = useAcessoContext();
  return state.ismaster && state.auth_admin ? children : <Navigate to="/" replace />;
};
