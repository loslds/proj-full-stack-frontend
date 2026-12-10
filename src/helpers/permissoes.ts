// C:\repository\proj-full-stack-frontend\src\helpers\permissoes.ts
//
// O que o usuário logado pode abrir, conforme `acessos.permissoes`.

type Permissao = { modulo: string; nivel: number };

/**
 * O Config está acima dos módulos: só a chave-master abre, nem o Administrador
 * da empresa. Os demais módulos abrem para quem os tem nas permissões.
 */
export function podeAbrir(permissoes: Permissao[] | undefined, modulo: string): boolean {
  if (modulo === 'Config') return false;
  return !!permissoes?.some((p) => p.modulo === modulo && Number(p.nivel) >= 1);
}
