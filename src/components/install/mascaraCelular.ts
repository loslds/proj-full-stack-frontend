// C:\repository\proj-full-stack-frontend\src\components\install\mascaraCelular.ts
//
// Máscara do celular do Brasil: (11) 9 9999-8888.
// Os sinais só aparecem quando já há número depois deles, para o apagar
// (Backspace) não ficar preso.

/** Fixo (11) 3333-4444; começando em 9 depois do DDD, a máscara é a do celular. */
export function mascaraTelefone(digitos = '', aceitaCelular: boolean): string {
  if (aceitaCelular && digitos[2] === '9') return mascaraBrasil(digitos);
  const d = digitos.slice(0, 10);
  if (!d) return '';

  let texto = `(${d.slice(0, 2)}`;
  if (d.length > 2) texto += `) ${d.slice(2, 6)}`;
  if (d.length > 6) texto += `-${d.slice(6)}`;
  return texto;
}

export function mascaraBrasil(digitos: string): string {
  const d = digitos.slice(0, 11);
  if (!d) return '';

  let texto = `(${d.slice(0, 2)}`;
  if (d.length > 2) texto += `) ${d[2]}`;
  if (d.length > 3) texto += ` ${d.slice(3, 7)}`;
  if (d.length > 7) texto += `-${d.slice(7)}`;
  return texto;
}
