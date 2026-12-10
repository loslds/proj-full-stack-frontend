// Instalação, tela 3: o usuário administrador.

import React from 'react';

import { CampoImagem } from './CampoImagem';
import ftPadrao from '@/assets/defaults/ft/ft_def_c_default.svg';
import { TelaInstalacao } from './TelaInstalacao';
import type { CadastroInicial, DadosUsuario } from './tipos';

const InstallUsuario: React.FC = () => {
  const [dados, setDados] = React.useState<DadosUsuario>({
    identificador: '', senha: '', confirma: '', pin: '', foto: '', foto_atual: '',
  });
  const [alterada, setAlterada] = React.useState(false);

  const carregar = React.useCallback(
    (d: CadastroInicial) =>
      setDados((atual) => ({
        ...atual,
        identificador: d.usuario?.identificador ?? atual.identificador,
        foto_atual: d.usuario?.foto_atual ?? '',
      })),
    [],
  );

  const mudar = (m: Partial<DadosUsuario>) => {
    setDados((a) => ({ ...a, ...m }));
    setAlterada(true);
  };

  return (
    <TelaInstalacao
      etapa="usuario"
      subtitulo="Criação do Usuário Administrador"
      onCarregar={carregar}
      montarCorpo={() =>
        dados.senha !== dados.confirma
          ? 'A senha e a confirmação estão diferentes.'
          : { identificador: dados.identificador, senha: dados.senha, pin: dados.pin, foto: dados.foto }
      }
      alterada={alterada}
      onEnviado={() => {
        setDados((a) => ({ ...a, senha: '', confirma: '', pin: '', foto: '' }));
        setAlterada(false);
      }}
    >
      {(feitas) => (
        <>
          <label className="inteiro">
            Nome de acesso *
            <input required minLength={3} maxLength={60} autoComplete="off" value={dados.identificador} onChange={(e) => mudar({ identificador: e.target.value })} />
          </label>
          <label>
            {feitas.usuario ? 'Nova senha (vazio = manter)' : 'Senha (mínimo 6) *'}
            <input type="password" required={!feitas.usuario} minLength={6} autoComplete="new-password" value={dados.senha} onChange={(e) => mudar({ senha: e.target.value })} />
          </label>
          <label>
            Repita a senha
            <input type="password" required={!!dados.senha} autoComplete="new-password" value={dados.confirma} onChange={(e) => mudar({ confirma: e.target.value })} />
          </label>
          <label>
            PIN (opcional, mínimo 4)
            <input type="password" minLength={4} autoComplete="new-password" value={dados.pin} onChange={(e) => mudar({ pin: e.target.value })} />
          </label>
          <CampoImagem rotulo="Foto do usuário" retrato padrao={ftPadrao} svg={dados.foto || dados.foto_atual} onEscolher={(foto) => mudar({ foto })} />
          <p className="inteiro">Este usuário é o Administrador: terá acesso a todos os módulos.</p>
        </>
      )}
    </TelaInstalacao>
  );
};

export default InstallUsuario;
