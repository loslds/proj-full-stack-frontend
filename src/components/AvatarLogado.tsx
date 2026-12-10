// C:\repository\proj-full-stack-frontend\src\components\AvatarLogado.tsx
//
// Avatar de quem está logado, ao lado do botão de tema, em todo cabeçalho.
// Sem foto, o retrato padrão. Sem usuário logado, não aparece.

import { useAcessoContext } from './contexts/ContextAcesso';
import avatarPadrao from '@/assets/defaults/ft/ft_def_c_default.svg';

export const AvatarLogado = () => {
  const { state } = useAcessoContext();
  if (!state.logado) return null;
  const nome = state.nomeuser || 'Meu perfil';

  return (
    <img
      src={state.img_svg_user || avatarPadrao}
      alt={`Usuário: ${nome}`}
      title={nome}
      style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
    />
  );
};
