// Instalação, tela 3: o usuário administrador.

import React from 'react';

import { TelaInstalacao } from './TelaInstalacao';
import type { CadastroInicial, DadosUsuario } from './tipos';

const InstallUsuario: React.FC = () => {
  const [dados, setDados] = React.useState<DadosUsuario>({ identificador: '', senha: '', confirma: '', pin: '' });
  const [alterada, setAlterada] = React.useState(false);

  const carregar = React.useCallback(
    (d: CadastroInicial) =>
      setDados((atual) => ({ ...atual, identificador: d.usuario?.identificador ?? atual.identificador })),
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
          : { identificador: dados.identificador, senha: dados.senha, pin: dados.pin }
      }
      alterada={alterada}
      onEnviado={() => {
        setDados((a) => ({ ...a, senha: '', confirma: '', pin: '' }));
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
        </>
      )}
    </TelaInstalacao>
  );
};

export default InstallUsuario;
