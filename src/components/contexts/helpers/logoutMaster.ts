//C:\repository\proj-full-stack-frontend\src\components\contexts\helpers\logoutMaster.ts
//
// SAIR da chave-master. Desfaz tudo o que o ChaveMasterOverlay ligou ao entrar
// (auth_admin, chvkey, ismaster e o nível/cor/ação de administrador).
// Um usuário LOGADO não é tocado: logado e auth continuam como estavam.

import { Dispatch } from "react";
import { AcessoAction } from "../ContextAcesso";

export function logoutMaster(dispatch: Dispatch<AcessoAction>) {
  // remove token
  localStorage.removeItem("token_admin");

  // limpa estado do context
  dispatch({ type: "auth_admin", payload: "" });
  dispatch({ type: "chvkey", payload: false });
  dispatch({ type: "ismaster", payload: false });

  // o nível de administrador não pode sobrar depois de sair da master
  dispatch({ type: "cor", payload: "" });
  dispatch({ type: "acao", payload: "" });
  dispatch({ type: "nivel", payload: 0 });
}
