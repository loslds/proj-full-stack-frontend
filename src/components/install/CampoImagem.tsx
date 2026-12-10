// C:\repository\proj-full-stack-frontend\src\components\install\CampoImagem.tsx
//
// Escolha do logo da empresa ou da foto do usuário. PNG ou JPG é reduzido (até 600 x 300) e colocado
// dentro de um SVG, que é o formato das imagens do sistema.

import React from 'react';

const comoImagem = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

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
}

export const CampoImagem: React.FC<Props> = ({ rotulo, svg, onEscolher }) => {
  const [erro, setErro] = React.useState('');

  const escolher = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    try {
      setErro('');
      onEscolher(await paraSvg(arquivo));
    } catch {
      setErro('Não foi possível ler essa imagem. Use PNG, JPG ou SVG.');
    }
  };

  return (
    <label className="inteiro">
      {rotulo}
      <input type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={escolher} />
      {erro && <span role="alert">{erro}</span>}
      {svg && <img src={comoImagem(svg)} alt={rotulo} style={{ maxWidth: 220, maxHeight: 110, alignSelf: 'flex-start' }} />}
    </label>
  );
};
