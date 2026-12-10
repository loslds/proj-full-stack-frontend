// C:\repository\proj-full-stack-frontend\src\routeList.tsx
//
// ÍNDICE do sistema: só os endereços em uso.
// As telas que ainda não têm endereço continuam em src/components/pages e
// entram aqui quando forem ligadas.

import React from "react";
import { ThemeProvider } from "styled-components";
import light from "@/themes/light";

import Home from "./components/pages/Home";
import InstallEmpresa from "./components/install/InstallEmpresa";
import InstallCadastro from "./components/install/InstallCadastro";
import InstallUsuario from "./components/install/InstallUsuario";
import Login from "./components/pages/Login";
import LoginInst from "./components/install/LoginInst";
import Visitante from "./components/pages/modulos/Visitante";
import Config from "./components/pages/modulos/Config";
import { CardDesenvolver } from "./cards/CardDesenvolver";

export interface IRoute {
  path: string;
  element: React.ReactElement;
}

export const RouteList: IRoute[] = [
  // Home e Instalação
  { path: "/", element: <Home /> },
  { path: "/install/empresa", element: <InstallEmpresa /> },
  { path: "/install/cadastro", element: <InstallCadastro /> },
  { path: "/install/usuario", element: <InstallUsuario /> },
  // Login da instalação (ainda não ligado ao servidor)
  { path: "/login-inst", element: <LoginInst /> },

  // Login geral: o acesso ao sistema depois da instalação concluída
  { path: "/login", element: <Login /> },

  // Módulos que já existem
  { path: "/modulos/visitante", element: <Visitante /> },
  { path: "/modulos/config", element: <Config /> },

  // Amostra do aviso "em desenvolvimento".
  // O card usa theme.colors.*; aberto direto pela rota precisa do ThemeProvider.
  { path: "/cards/desenvolver", element: <ThemeProvider theme={light}><CardDesenvolver /></ThemeProvider> },
];
