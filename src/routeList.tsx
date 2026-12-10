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
import LoginNova from "./components/pages/LoginNova";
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

  // Login: o atual e o do padrão novo (ainda não ligado ao servidor)
  { path: "/login", element: <Login /> },
  { path: "/nova-login", element: <LoginNova /> },

  // Módulos que já existem
  { path: "/modulos/visitante", element: <Visitante /> },
  { path: "/modulos/config", element: <Config /> },

  // Amostra do aviso "em desenvolvimento".
  // O card usa theme.colors.*; aberto direto pela rota precisa do ThemeProvider.
  { path: "/cards/desenvolver", element: <ThemeProvider theme={light}><CardDesenvolver /></ThemeProvider> },
];
