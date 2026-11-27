// C:\repository\proj-full-stack-frontend\src\components\pages\filtrarSlides.ts
//
// Separa os slides do carrossel pelo tipo de mídia que têm.

import type { ItemCarrossel } from '@/layoutpadrao';

export type TipoSlide = 'imagem' | 'video' | 'ambos';

const tipoDoSlide = (item: ItemCarrossel): TipoSlide =>
  item.video ? (item.imagem ? 'ambos' : 'video') : 'imagem';

/** Itens do tipo escolhido; sem escolha, todos. */
export const filtrarSlides = (itens: ItemCarrossel[], tipo: TipoSlide | null) =>
  tipo ? itens.filter((item) => tipoDoSlide(item) === tipo) : itens;
