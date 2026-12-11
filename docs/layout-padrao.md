# Layout padrão (nova cara)

Estado em **2026-11-24**, branch `nova-ui`. Em **2026-12-10** a Home nova passou a ser a página inicial (`/`); a anterior foi guardada fora do projeto (ver `arquivos-guardados.md`). O endereço antigo `/nova-home` foi retirado. As outras telas continuam com os `Layout*` e `Hearder*` antigos até migrarem, uma a uma.

## Por que

Havia ~40 arquivos `Hearder*` (4.264 linhas) e ~40 `Layout*` (3.562 linhas) quase idênticos: cada layout repassa ~20 props para o header, e o header repassa de novo para os botões. O layout padrão troca essa cópia por **um** `LayoutPadrao`, configurado por um objeto em cada página.

## Estrutura da tela

```text
┌──────────────────────────────────────────────────────┐
│                        [ícone 25px] qui, 19/11/26 17:30 │ faixa fina
├──────────────────────────────────────────────────────┤
│ [logo]            TÍTULO                   [extras][Switch] │ cabeçalho (~45px)
├──────────────────────────────────────────────────────┤
│ [☰]  conteúdo (largura total, botão Menu flutuante)    │ main
│      Home: carrossel de imagens e vídeos              │
├──────────────────────────────────────────────────────┤
│ mensagem                       [Voltar][Continuar][Sair] │ rodapé (fixo)
└──────────────────────────────────────────────────────┘
```

- Largura total da tela (sem a faixa central de ~800px antiga).
- O **Switch de tema** é padrão em toda página. Botões específicos da página entram em `botoesExtras`, antes do Switch. A **ajuda da página** fica no fim do menu lateral, abaixo de uma separação grossa (4px), não no cabeçalho.
- **Menu lateral (gaveta)**: abre da esquerda por cima da página; um fundo escuro bloqueia o clique no que está embaixo. Fecha ao clicar fora, ao apertar Esc ou ao escolher um item. Trava a rolagem da página, prende o Tab dentro do menu e devolve o foco ao botão Menu ao fechar. A imagem do item aparece **antes** do texto.
- O **botão Menu** é só um ícone (`btn_def_c_menu_off.svg`) flutuando logo abaixo da linha do cabeçalho, sem ocupar uma faixa: a âncora `BarraMenu` tem altura zero e é `sticky`, então ao rolar o botão gruda no topo da janela. O `main` ganha recuo à esquerda para o botão não cobrir o conteúdo. O **rodapé** é `sticky` embaixo.

## Arquivos (`src/layoutpadrao/`)

| Arquivo | Responsabilidade |
| --- | --- |
| `tipos.ts` | `ConfigPagina`, `ItemMenu`, `AcaoRodape`, `PropsLayoutPadrao`. |
| `styledLayoutPadrao.ts` | Todos os estilos; alturas e camadas (z-index) em constantes. |
| `LayoutPadrao.tsx` | Junta cabeçalho, barra do menu, conteúdo, rodapé e menu lateral. |
| `HeaderPadrao.tsx` | Faixa do topo e cabeçalho (logo, título, extras, Switch). |
| `MenuGaveta.tsx` | Menu lateral com a lógica de fechar, foco e rolagem; item de ajuda no fim. |
| `CarrosselBanner.tsx` | Slides (vídeo e/ou imagem) trocando sozinhos, setas, contador ("3 / 500") e pausa; transição suave só com as animações ligadas. |
| `JanelaModal.tsx` | Janela onde abre o conteúdo escolhido no menu; bloqueia a página e o botão do menu (`<dialog>`). |
| `RodapePadrao.tsx` | Mensagem e botões de ação. |
| `RelogioData.tsx` | Dia da semana, data e hora; atualiza a cada 15 s. |
| `index.ts` | Ponto único de importação (`@/layoutpadrao`). |

Primeira página no padrão: `src/components/pages/Home.tsx`. Visitantes: `pages/modulos/NovoVisitantes.tsx` (`/novo-visitantes`, 2026-12-11; o item "Sobre" mostra `src/cards/CardHlpSobre.tsx` no conteúdo, texto em teste; o menu da Home segue abrindo a antiga, `/modulos/visitante`).

## Config novo

`pages/modulos/NovoConfig.tsx` (`/novo-config`, só com a senha-master; 2026-12-11). A Home já abre este. Menu pedido pela dona, com submenus (`ItemMenu.subitens`): Tabelas do Sistema; "Tabela: nome" (depois de escolher); Ações (Refrescar e Operações); Util; Ferramentas ("Incluir fotos e vídeos (slides)": abre `cards/CardHlpIncluirSlides` em modal: princípios, caminho da pasta e "Verificar pasta" (`POST /api/slides-pasta/analisar`, só master, não grava); o botão Incluir ainda não está ligado); separados, Status (variáveis do ContextAcesso, em modal); no fim, a ajuda. Só "Tabelas do Sistema" funciona: grava `nametable` no contexto e mantém o menu aberto. Os demais estão desabilitados até serem ligados. "Config antigo" no menu abre a tela anterior até a migração terminar.

## Conteúdo do menu abre em janela modal

Regra da dona (2026-12-11): o que se abre pelo menu fica numa `JanelaModal`, nunca solto no conteúdo, para o menu não ficar ativo por trás e não haver duas páginas abertas. Fecha pelo botão de sair ou Esc.

## Botão de sair

Regra da dona (2026-12-11): todo botão de sair/fechar leva a imagem **antes** do texto, sempre `btn_def_c_sair` (círculo); conforme a caixa, pode ser `btn_def_q_sair` (quadrado). Ambas em `src/assets/defaults/btn/`.

## Como criar uma página com o layout padrão

1. Monte um `ConfigPagina`: `titulo`, `logo`, `onClickAjuda` (vira o item de ajuda do menu), `itensMenu`, `acoesRodape`.
2. Guarde `temaEscuro` e `mensagem` com `useState` na página.
3. Envolva tudo em `ThemeProvider` (**fora** do layout, para o tema pintar a página inteira) e use `<LayoutPadrao config=... temaEscuro=... onAlternarTema=... mensagem=...>`.
4. Botões específicos: passe em `botoesExtras`.

## Decisões

- **Tela cheia e "smart"**: pouco ou nenhum afastamento lateral; a mesma tela serve no PC e no celular.
- **Cores só pelo tema**: criado o token `scrimColor` (camada sobre a página com o menu aberto) em `themes/light.ts`, `themes/dark.ts` e `styles/styled.d.ts`.
- Cores iniciais: fundo branco e texto preto; no escuro, o inverso.

## Acesso no menu da Home

O último item do menu da `Home` depende do `AcessoProvider`: o **avatar** do usuário (abre "Meus dados") quando `logado`; **Master (abortar)** quando `chvkey` está ativa, sem usuário e sem master os módulos ficam desligados. A master abre tudo, a qualquer hora; o logado abre os módulos das suas permissões, nunca o Config (só da master). O **Visitante** é público: abre sem login (só fica fechado com a instalação incompleta ou o sistema reprovado na verificação). Com a instalação concluída aparece o item **Login** (`/login-inst`, `components/install/LoginInst.tsx`, ligado a `/api/auth/login`), que é o acesso ao sistema; depois do login o cabeçalho (no `LayoutPadrao` e no Visitante) mostra o logo da empresa escolhida, ou `lg_def_ope_default` se ela não tiver; o avatar do usuário logado segue a mesma regra: a foto dele (recortada na moldura redonda na instalação) ou `ft_def_c_default`, e aparece também no cabeçalho, ao lado do botão de tema; o `pages/Login.tsx` antigo está fora do índice; antes disso não há item de acesso. "Concluir" na instalação volta à Home e encerra a master.   Falta o logoff do usuário na Home nova. Ao abrir, a Home verifica o sistema (`useVerificacao.ts`, `/api/system/health`): sem aprovação, os módulos ficam desligados para quem não tem a chave-master; com erro, a página lista os problemas com o botão "Verificar de novo". Na abertura aparecem as janelas de checagem e de sistema inoperante (`AvisosIniciais.tsx`), provisórias até o sistema ficar pronto. A de checagem só fecha pelo botão; a de sistema inoperante fecha sozinha. O passo a passo da instalação está em `components/install/CardHlpInstall.tsx` (item "Como instalar" na Home incompleta e "Ajuda da Instalação" nas telas); se os campos mudarem, atualize o texto.

**Primeiro acesso** (2026-12-10): com o cadastro incompleto, módulos e Login ficam desabilitados para todos. Com a chave-master ativa o menu tem o item **Instalação**. Enquanto o cadastro estiver incompleto (`GET /api/system/instalacao`: empresa, funcionário e usuário com chave), só ele fica habilitado; completo, ele fica desabilitado e os módulos voltam; "Master (abortar)" continua. A tela de cadastro da primeira empresa ainda não existe.

## Instalação (primeiro cadastro)

Três telas em `src/components/install/`: `/install/empresa` ("Criação da nova Empresa"), `/install/cadastro` ("Cadastramento da nova Empresa") e `/install/usuario` ("Criação do Usuário Administrador"). `TelaInstalacao` é a moldura comum: título "Instalação", mensagem da tela, andamento na horizontal no alto (`PassosInstalacao`: imagens de empresa, cadastro e login ligadas por barras de 10×100 px, azul claro → verde claro, sem ação), campos centralizados abaixo, menu para ir direto à tela e rodapé Voltar / Continuar (só depois de Enviar). O que não foi enviado é descartado; Voltar na tela da empresa vai à Home e sai da senha-master. Há uma única empresa: se já existe, as telas vêm preenchidas e Enviar altera. Exige a senha-master.

## Carrossel da Home

Desde 2026-11-27 a Home piloto mostra os slides do backend: `components/pages/useSlidesHome.ts` busca `GET /api/slides/search?id_empresas=0&ativo=1` (os padrão) e entrega ao `CarrosselBanner`. Cada item tem vídeo, imagem ou os dois (lado a lado; um sob o outro em tela estreita), título e descrição. Vídeo toca sem som, em repetição, e para junto com o carrossel. Relógio (regra da dona, 2026-11-27): slide com vídeo fica 15 s (2026-12-11; o vídeo mais longo é cortado; em 2026-12-10 chegou a ser 8 s) e slide só com imagem 5 s (o campo `duracao_s` do banco não é usado pela Home); usar o mouse ou o teclado no carrossel interrompe; parado e sem uso por 30 s (inclusive pelo botão de pausa), volta sozinho; sair com o mouse volta na hora, salvo se pausado no botão. Troca sozinho mesmo com as animações do Windows desligadas (só sai a transição suave). Sem slides, carregando ou com erro, aparece uma mensagem. Acima do carrossel, `pages/FiltroSlides.tsx` (regra em `filtrarSlides.ts`) filtra por "Só imagem", "Só vídeo" e "Imagem e vídeo", com a quantidade de cada; nenhum marcado mostra todos, e trocar o filtro recomeça do primeiro. Ordem por `id`: o sorteio ainda não existe. Ver `../../proj-full-stack-backend/docs/carrossel-home.md`.

## Pendências

- Migrar as demais telas (uma a uma, só quando a nova funcionar) e então aposentar `Layout*` e `Hearder*` antigos. **Não apague** os antigos sem aprovação.
- O Switch mantém as cores fixas do header antigo (`#21ba02` e `#fa140c`, que indicam ligado e desligado). A regra 3.5 pede cor só por tema; falta decidir se viram tokens.
- A faixa do cabeçalho usa `headerBackground`, que no tema escuro é cinza claro (`#7e7b7b`); ajustar se o visual não agradar.
- Ligar o menu aos módulos reais conforme as rotas existirem (hoje só `/modulos/visitante` e `/modulos/config`).
- Carrossel: falta o sorteio e escolher os slides pela empresa. A mensagem de erro não foi testada.
- Os botões de ajuda e do rodapé da Home piloto só mostram mensagem; a lógica de cada tela virá com os testes.

Com usuário logado, o avatar dele (foto ou `ft_def_c_default`) aparece em todo cabeçalho, ao lado do botão de tema (`components/AvatarLogado.tsx`, também nos cabeçalhos antigos do Visitante e do Config).
