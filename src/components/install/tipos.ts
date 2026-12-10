// Dados das três etapas do primeiro cadastro.

export interface Contato {
  documento: string;
  celular: string;
  tem_whatsapp: boolean;
  fone_fixo: string;
  fone_contacto: string;
  email: string;
  cep: string;
  endereco: string;
  complemento: string;
  bairro: string;
  id_estados: number;
  id_cidades: number;
}

export interface DadosEmpresa extends Contato {
  id_pessoas: number;
  nome: string;
  fantasy: string;
  /** logo novo (SVG), vazio = manter */
  logo: string;
  /** logo já gravado */
  logo_atual: string;
}

export interface DadosResponsavel extends Contato {
  nome: string;
  fantasy: string;
}

export interface DadosUsuario {
  identificador: string;
  senha: string;
  confirma: string;
  pin: string;
  /** foto nova (SVG), vazio = manter */
  foto: string;
  /** foto já gravada */
  foto_atual: string;
}

/** O que o backend devolve: null = etapa ainda não gravada. */
export interface CadastroInicial {
  empresa: Partial<DadosEmpresa> | null;
  cadastro: Partial<DadosResponsavel> | null;
  usuario: { identificador: string; temPin: boolean; foto_atual: string } | null;
}

export type Etapa = 'empresa' | 'cadastro' | 'usuario';

export const ETAPAS: { id: Etapa; rotulo: string }[] = [
  { id: 'empresa', rotulo: 'Empresa' },
  { id: 'cadastro', rotulo: 'Cadastro' },
  { id: 'usuario', rotulo: 'Usuário' },
];

export const contatoVazio: Contato = {
  documento: '',
  celular: '',
  tem_whatsapp: false,
  fone_fixo: '',
  fone_contacto: '',
  email: '',
  cep: '',
  endereco: '',
  complemento: '',
  bairro: '',
  id_estados: 0,
  id_cidades: 0,
};
