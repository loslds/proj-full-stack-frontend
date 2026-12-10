// C:\repository\proj-full-stack-frontend\src\helpers\permissoes.ts
//
// O que o usuário logado pode abrir, conforme `acessos.permissoes`.

type Permissao = { modulo: string; nivel: number };

/** O Config só abre para o nível máximo (Administrador); os demais, para quem tem o módulo. */
export function podeAbrir(permissoes: Permissao[] | undefined, modulo: string): boolean {
  const minimo = modulo === 'Config' ? 5 : 1;
  return !!permissoes?.some((p) => p.modulo === modulo && Number(p.nivel) >= minimo);
}
