
//C:\repository\proj-full-stack-frontend\src\components\contexts\helpers\logoutMaster.ts

import { Dispatch } from "react";
import { AcessoAction } from "../ContextAcesso";

export function logoutLogin(dispatch: Dispatch<AcessoAction>) {
  // remove token
  localStorage.removeItem("token_aut");

  // limpa estado do context
  dispatch({ type: "auth", payload: "" });
  dispatch({ type: "logado", payload: "" });
  dispatch({ type: "identificador", payload: "" });
  dispatch({ type: "senha", payload: "" });
  dispatch({ type: "pinnumber", payload: "" });
  dispatch({ type: "pinchar", payload: "" });
  // o cabeçalho volta a mostrar o logo do sistema
  dispatch({ type: "id_emp", payload: 0 });
  dispatch({ type: "nomeemp", payload: "" });
  dispatch({ type: "fantemp", payload: "" });
  dispatch({ type: "id_logo_emp", payload: 0 });
  dispatch({ type: "logo_svg_emp", payload: "" });
  dispatch({ type: "id_img_user", payload: 0 });
  dispatch({ type: "img_svg_user", payload: "" });
  dispatch({ type: "permissoes", payload: [] });
}

