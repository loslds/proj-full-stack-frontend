// C:\repository\proj-full-stack-frontend\src\components\install\LoginInst.tsx
//
// LOGIN DA INSTALAÇÃO, rota "/login-inst" (antes LoginNova, "/nova-login").
// SÓ VISUAL: ainda não chama o backend. As empresas são de demonstração e
// os botões "Simular" mostram as mensagens que o backend devolve
// (POST /api/auth/login: 401 "Acesso negado.", 423 bloqueado com minutos,
// 423 com resgate).
// O login geral (pages/Login.tsx) fica para quando o sistema já tiver usuários.

import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';

import light from '@/themes/light';
import dark from '@/themes/dark';
import { LayoutPadrao } from '@/layoutpadrao';
import type { ConfigPagina } from '@/layoutpadrao';

import lgSistema from '@/assets/defaults/lg/lg_def_ope_sistema.svg';
import btnVoltar from '@/assets/defaults/btn/btn_def_c_voltar.svg';
import btnEntrar from '@/assets/defaults/btn/btn_def_c_entrar.svg';

// ------------------------------------------------------------
// Estilo (cores só pelo tema)
// ------------------------------------------------------------

const Centro = styled.div`
  display: flex;
  justify-content: center;
  padding: 24px 0;
`;

const Caixa = styled.form`
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.backgroundColorAlt};
`;

const Titulo = styled.h2`
  margin: 0;
  font-size: 18px;
`;

const Campo = styled.label`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
`;

const Entrada = styled.input`
  height: 36px;
  padding: 0 10px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 4px;
  &:focus {
    outline: 2px solid ${({ theme }) => theme.colors.textColor};
    outline-offset: 1px;
  }
`;

const Seletor = styled.select`
  height: 36px;
  padding: 0 8px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 4px;
`;

const LinhaSegredo = styled.div`
  display: flex;
  gap: 8px;
`;

const BotaoQuadrado = styled.button`
  flex: 0 0 36px;
  height: 36px;
  font-size: 13px;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 4px;
  cursor: pointer;
  &:hover {
    background: ${({ theme }) => theme.colors.hoverColor};
  }
`;

const Aviso = styled.p<{ $tipo: 'erro' | 'bloqueio' }>`
  margin: 0;
  padding: 8px 10px;
  font-size: 13px;
  border: 1px solid ${({ theme }) => theme.colors.textColor};
  border-left-width: 5px;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.backgroundColor};
  font-weight: ${({ $tipo }) => ($tipo === 'bloqueio' ? 'bold' : 'normal')};
`;

const Resgate = styled.button`
  align-self: flex-start;
  padding: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textColor};
  background: none;
  border: none;
  text-decoration: underline;
  cursor: pointer;
`;

const Simular = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px dashed ${({ theme }) => theme.colors.borderColor};
  font-size: 12px;
`;

const Chip = styled.button`
  padding: 3px 8px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textColor};
  background: ${({ theme }) => theme.colors.backgroundColor};
  border: 1px solid ${({ theme }) => theme.colors.borderColor};
  border-radius: 12px;
  cursor: pointer;
  &:hover {
    background: ${({ theme }) => theme.colors.hoverColor};
  }
`;

// ------------------------------------------------------------
// Dados de demonstração
// ------------------------------------------------------------

/** Depois vem do backend (lista pública de empresas). */
const EMPRESAS_DEMO = [
  { id: 1, nome: 'JR Bordados' },
  { id: 2, nome: 'Empresa de teste' },
];

type Aviso = { tipo: 'erro' | 'bloqueio'; texto: string } | null;

// ------------------------------------------------------------
// Página
// ------------------------------------------------------------

const LoginInst: React.FC = () => {
  const navigate = useNavigate();
  const [temaEscuro, setTemaEscuro] = React.useState(false);
  const [mensagem, setMensagem] = React.useState('Informe a empresa, o identificador e a senha.');

  const [idEmpresa, setIdEmpresa] = React.useState('');
  const [identificador, setIdentificador] = React.useState('');
  const [segredo, setSegredo] = React.useState('');
  const [porPin, setPorPin] = React.useState(false);
  const [aviso, setAviso] = React.useState<Aviso>(null);

  const entrar = (evento?: React.FormEvent) => {
    evento?.preventDefault();

    if (!idEmpresa) return setAviso({ tipo: 'erro', texto: 'Escolha a empresa.' });
    if (identificador.trim().length < 3) {
      return setAviso({ tipo: 'erro', texto: 'O identificador precisa de ao menos 3 caracteres.' });
    }
    if (!segredo) return setAviso({ tipo: 'erro', texto: porPin ? 'Digite o PIN.' : 'Digite a senha.' });

    // Tela piloto: ainda não chama o backend.
    setAviso(null);
    setMensagem('Piloto visual: o login ainda não chama o backend.');
  };

  const trocarModo = () => {
    setPorPin((anterior) => !anterior);
    setSegredo('');
    setAviso(null);
  };

  const config: ConfigPagina = {
    titulo: 'Login da Instalação',
    logo: lgSistema,
    titleLogo: 'Sistema',
    titleAjuda: 'Ajuda do Login',
    onClickAjuda: () =>
      setMensagem('Ajuda do Login: escolha a empresa, digite seu identificador e a senha (ou troque para o PIN).'),
    acoesRodape: [
      { id: 'voltar', rotulo: 'Voltar', imagem: btnVoltar, onClick: () => navigate('/') },
      { id: 'entrar', rotulo: 'Entrar', imagem: btnEntrar, onClick: () => entrar() },
    ],
  };

  return (
    <ThemeProvider theme={temaEscuro ? dark : light}>
      <LayoutPadrao
        config={config}
        temaEscuro={temaEscuro}
        onAlternarTema={() => setTemaEscuro((anterior) => !anterior)}
        mensagem={mensagem}
      >
        <Centro>
          <Caixa onSubmit={entrar} noValidate>
            <Titulo>Acesso ao sistema</Titulo>

            <Campo>
              Empresa
              <Seletor value={idEmpresa} onChange={(e) => setIdEmpresa(e.target.value)}>
                <option value="">Selecione a empresa...</option>
                {EMPRESAS_DEMO.map((empresa) => (
                  <option key={empresa.id} value={empresa.id}>
                    {empresa.nome}
                  </option>
                ))}
              </Seletor>
            </Campo>

            <Campo>
              Identificador
              <Entrada
                value={identificador}
                onChange={(e) => setIdentificador(e.target.value)}
                placeholder="mínimo 3 caracteres"
                autoComplete="username"
              />
            </Campo>

            <Campo>
              {porPin ? 'PIN' : 'Senha'}
              <LinhaSegredo>
                <Entrada
                  style={{ flex: 1 }}
                  type="password"
                  value={segredo}
                  onChange={(e) => setSegredo(e.target.value)}
                  placeholder={porPin ? 'letras, números e símbolos' : 'sua senha'}
                  autoComplete={porPin ? 'off' : 'current-password'}
                />
                <BotaoQuadrado
                  type="button"
                  onClick={trocarModo}
                  title={porPin ? 'Entrar com senha' : 'Entrar com PIN'}
                  aria-label={porPin ? 'Entrar com senha' : 'Entrar com PIN'}
                >
                  {porPin ? 'Aa' : '#'}
                </BotaoQuadrado>
              </LinhaSegredo>
            </Campo>

            {aviso && (
              <Aviso $tipo={aviso.tipo} role="alert">
                {aviso.texto}
              </Aviso>
            )}

            <Resgate type="button" onClick={() => setMensagem('Resgate: ainda não existe (próxima etapa).')}>
              Esqueci minha senha / Resgatar acesso
            </Resgate>

            <Simular>
              <span>Simular resposta:</span>
              <Chip type="button" onClick={() => setAviso({ tipo: 'erro', texto: 'Acesso negado.' })}>
                Acesso negado
              </Chip>
              <Chip
                type="button"
                onClick={() =>
                  setAviso({ tipo: 'bloqueio', texto: 'Acesso bloqueado temporariamente. Tente novamente em 12 min.' })
                }
              >
                Bloqueado 12 min
              </Chip>
              <Chip
                type="button"
                onClick={() =>
                  setAviso({ tipo: 'bloqueio', texto: 'Acesso bloqueado. Use o resgate abaixo para recuperar o acesso.' })
                }
              >
                Até o resgate
              </Chip>
              <Chip type="button" onClick={() => setAviso(null)}>
                Limpar
              </Chip>
            </Simular>
          </Caixa>
        </Centro>
      </LayoutPadrao>
    </ThemeProvider>
  );
};

export default LoginInst;
