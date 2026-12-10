// C:\repository\proj-full-stack-frontend\src\components\install\LoginInst.tsx
//
// ACESSO AO SISTEMA depois da instalação, rota "/login-inst".
// Entra pelo backend: GET /api/auth/empresas e POST /api/auth/login
// (401 "Acesso negado.", 423 bloqueado com os minutos ou com resgate).
// O resgate de acesso ainda não existe.

import React from 'react';
import styled, { ThemeProvider } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import api from '@/api/api';
import { useAcessoContext } from '@/components/contexts/ContextAcesso';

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

interface RespostaLogin {
  token: string;
  usuario: { foto: string; id: number; nome: string };
  permissoes: { modulo: string; cargo: string; acao: string; cor: string; nivel: number }[];
  empresa: { id: number; nome: string; fantasy: string; logo: string };
}

interface ErroLogin {
  message?: string;
  minutos_restantes?: number;
  resgate?: boolean;
}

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
  const [empresas, setEmpresas] = React.useState<{ id: number; fantasy: string }[]>([]);
  const [entrando, setEntrando] = React.useState(false);
  const { dispatch } = useAcessoContext();

  React.useEffect(() => {
    const controle = new AbortController();
    api
      .get<{ empresas: { id: number; fantasy: string }[] }>('/auth/empresas', { signal: controle.signal })
      .then(({ data }) => {
        setEmpresas(data.empresas);
        // com uma só empresa ela já vem escolhida
        if (data.empresas.length === 1) setIdEmpresa(String(data.empresas[0].id));
      })
      .catch(() => {
        if (!controle.signal.aborted) setMensagem('Não foi possível falar com o servidor.');
      });
    return () => controle.abort();
  }, []);

  const entrar = async (evento?: React.FormEvent) => {
    evento?.preventDefault();

    if (!idEmpresa) return setAviso({ tipo: 'erro', texto: 'Escolha a empresa.' });
    if (identificador.trim().length < 3) {
      return setAviso({ tipo: 'erro', texto: 'O identificador precisa de ao menos 3 caracteres.' });
    }
    if (!segredo) return setAviso({ tipo: 'erro', texto: porPin ? 'Digite o PIN.' : 'Digite a senha.' });

    if (entrando) return;
    setAviso(null);
    setEntrando(true);
    setMensagem('Entrando...');
    try {
      const { data } = await api.post<RespostaLogin>('/auth/login', {
        id_empresas: Number(idEmpresa),
        identificador: identificador.trim(),
        senha: segredo,
        modo: porPin ? 'pin' : 'senha',
      });
      localStorage.setItem('token_aut', data.token);
      dispatch({ type: 'auth', payload: data.token });
      dispatch({ type: 'logado', payload: true });
      dispatch({ type: 'identificador', payload: identificador.trim() });
      dispatch({ type: 'id_user', payload: data.usuario.id });
      dispatch({ type: 'permissoes', payload: data.permissoes ?? [] });
      dispatch({ type: 'nomeuser', payload: data.usuario.nome });
      dispatch({ type: 'id_emp', payload: data.empresa.id });
      dispatch({ type: 'nomeemp', payload: data.empresa.nome });
      dispatch({ type: 'fantemp', payload: data.empresa.fantasy });
      const { foto } = data.usuario;
      dispatch({ type: 'id_img_user', payload: foto ? data.usuario.id : 0 });
      dispatch({
        type: 'img_svg_user',
        payload: foto ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(foto)}` : '',
      });
      const { logo } = data.empresa;
      dispatch({ type: 'id_logo_emp', payload: logo ? data.empresa.id : 0 });
      dispatch({
        type: 'logo_svg_emp',
        payload: logo ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(logo)}` : '',
      });
      navigate('/');
    } catch (erro) {
      const resposta = axios.isAxiosError<ErroLogin>(erro) ? erro.response : undefined;
      if (!resposta) {
        setMensagem('Não foi possível falar com o servidor.');
      } else {
        const { message = 'Acesso negado.', minutos_restantes, resgate } = resposta.data;
        setAviso({
          tipo: resposta.status === 423 ? 'bloqueio' : 'erro',
          texto:
            message +
            (minutos_restantes ? ` Tente novamente em ${minutos_restantes} min.` : '') +
            (resgate ? ' Fale com o administrador.' : ''),
        });
        setMensagem('Não foi possível entrar.');
      }
      setSegredo('');
    } finally {
      setEntrando(false);
    }
  };

  const trocarModo = () => {
    setPorPin((anterior) => !anterior);
    setSegredo('');
    setAviso(null);
  };

  const config: ConfigPagina = {
    titulo: 'Login',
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
                {empresas.map((empresa) => (
                  <option key={empresa.id} value={empresa.id}>
                    {empresa.fantasy}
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

            <Resgate type="button" onClick={() => setMensagem('O resgate ainda não existe: fale com o administrador.')}>
              Esqueci minha senha / Resgatar acesso
            </Resgate>
            {/* o botão Entrar fica no rodapé, fora do formulário: este faz o Enter funcionar */}
            <button type="submit" hidden />
          </Caixa>
        </Centro>
      </LayoutPadrao>
    </ThemeProvider>
  );
};

export default LoginInst;
