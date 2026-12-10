// C:\repository\proj-full-stack-frontend\src\components\install\mascaraCelular.ts
//
// Máscara do celular do Brasil: (11) 9 9999-8888.
// Os sinais só aparecem quando já há número depois deles, para o apagar
// (Backspace) não ficar preso.

export function mascaraBrasil(digitos: string): string {
  const d = digitos.slice(0, 11);
  if (!d) return '';

  let texto = `(${d.slice(0, 2)}`;
  if (d.length > 2) texto += `) ${d[2]}`;
  if (d.length > 3) texto += ` ${d.slice(3, 7)}`;
  if (d.length > 7) texto += `-${d.slice(7)}`;
  return texto;
}
