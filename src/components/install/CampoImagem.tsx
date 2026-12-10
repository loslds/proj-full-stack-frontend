// C:\repository\proj-full-stack-frontend\src\components\install\CampoImagem.tsx
//
// Escolha do logo da empresa ou da foto do usuário. Tudo vira SVG, o formato
// das imagens do sistema: o logo é reduzido (até 600 x 300); a foto é recortada
// no meio, em círculo, dentro da moldura padrão de retrato.

import React from 'react';

const comoImagem = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

// medidas da moldura padrão (ft_def_moldura.svg)
const LADO = 694;
const RAIO = 287;

/** A foto, sempre quadrada, pelo meio, recortada no círculo da moldura. */
async function paraRetrato(arquivo: File): Promise<string> {
  const endereco = URL.createObjectURL(arquivo);
  const imagem = new Image();
  imagem.src = endereco;
  try {
    await imagem.decode();
  } finally {
    URL.revokeObjectURL(endereco);
  }

  const lado = RAIO * 2;
  const corte = Math.min(imagem.naturalWidth, imagem.naturalHeight);
  const tela = document.createElement('canvas');
  tela.width = lado;
  tela.height = lado;
  const pincel = tela.getContext('2d');
  if (!pincel || !corte) throw new Error('imagem vazia');
  pincel.fillStyle = '#ffffff';
  pincel.fillRect(0, 0, lado, lado);
  pincel.drawImage(
    imagem,
    (imagem.naturalWidth - corte) / 2, (imagem.naturalHeight - corte) / 2, corte, corte,
    0, 0, lado, lado,
  );

  const meio = LADO / 2;
  const anel = (raio: number, cor: string, largura: number) =>
    `<circle cx="${meio}" cy="${meio}" r="${raio}" fill="none" stroke="${cor}" stroke-width="${largura}"/>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${LADO}" height="${LADO}" viewBox="0 0 ${LADO} ${LADO}">` +
    `<defs><clipPath id="retrato"><circle cx="${meio}" cy="${meio}" r="${RAIO}"/></clipPath></defs>` +
    `<image x="${meio - RAIO}" y="${meio - RAIO}" width="${lado}" height="${lado}" clip-path="url(#retrato)" ` +
    `href="${tela.toDataURL('image/jpeg', 0.9)}"/>` +
    anel(332.9, '#C4C4C4', 28.5) +
    anel(304.1, '#000000', 28.5) +
    anel(RAIO, '#ff0000', 19) +
    '</svg>'
  );
}

async function paraSvg(arquivo: File): Promise<string> {
  if (arquivo.type === 'image/svg+xml') return arquivo.text();

  const imagem = await createImageBitmap(arquivo);
  const escala = Math.min(1, 600 / imagem.width, 300 / imagem.height);
  const largura = Math.round(imagem.width * escala);
  const altura = Math.round(imagem.height * escala);
  const tela = document.createElement('canvas');
  tela.width = largura;
  tela.height = altura;
  tela.getContext('2d')?.drawImage(imagem, 0, 0, largura, altura);

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}">` +
    `<image width="${largura}" height="${altura}" href="${tela.toDataURL('image/png')}"/></svg>`
  );
}

interface Props {
  rotulo: string;
  svg: string;
  onEscolher: (svg: string) => void;
  /** foto de pessoa: vai para a moldura redonda */
  retrato?: boolean;
  /** imagem mostrada enquanto não há nenhuma */
  padrao?: string;
}

export const CampoImagem: React.FC<Props> = ({ rotulo, svg, onEscolher, retrato, padrao }) => {
  const [erro, setErro] = React.useState('');

  const escolher = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    try {
      setErro('');
      onEscolher(await (retrato ? paraRetrato(arquivo) : paraSvg(arquivo)));
    } catch {
      setErro('Não foi possível ler essa imagem. Use PNG, JPG ou SVG.');
    }
  };

  return (
    <label className="inteiro">
      {rotulo}
      <input type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={escolher} />
      {erro && <span role="alert">{erro}</span>}
      {(svg || padrao) && (
        <img
          src={svg ? comoImagem(svg) : padrao}
          alt={rotulo}
          style={{ maxWidth: 220, maxHeight: retrato ? 160 : 110, alignSelf: 'flex-start' }}
        />
      )}
    </label>
  );
};
