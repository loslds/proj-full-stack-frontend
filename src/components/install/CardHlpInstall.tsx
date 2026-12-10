// C:\repository\proj-full-stack-frontend\src\components\install\CardHlpInstall.tsx
//
// Ajuda da INSTALAÇÃO: o passo a passo para o sistema começar a funcionar.
// Se as telas da Instalação mudarem (campos ou botões), atualize este texto.

import { CardModalCenter } from '@/modal/CardModalCenter';
import { CardModalAround } from '@/modal/CardModalAround';
import { CardModalTextoColumn } from '@/modal/CardModalTextoColumn';
import { ContentCardImgPnl } from '@/cards/ContentCardImgPnl';
import { CardHlpFooter1 } from '@/cards/CardHlpFooter1';

interface PropsCardHlpInstall {
  imgpnl?: string;
  onclosesair?: () => void;
}

export const CardHlpInstall = ({ imgpnl, onclosesair }: PropsCardHlpInstall) => (
  <CardModalCenter>
    <CardModalAround>
      <ContentCardImgPnl
        heightpnl="62px"
        widthpnl="130px"
        imgpnl={imgpnl}
        titlepnl="Instalação do Sistema."
        onClickpnl={() => {}}
      />
    </CardModalAround>

    <CardModalTextoColumn>
      {/* o botão de fechar do rodapé não pode enviar o formulário (recarregaria a página) */}
      <form onSubmit={(e) => e.preventDefault()}>
        <h2>Como fazer o sistema começar a funcionar.</h2>
        <p>
          O sistema só libera os módulos depois do cadastro inicial: a Empresa, o
          Responsável e o Usuário Administrador. É feito uma vez, por quem tem a
          senha-master.
        </p>

        <h3>Antes de começar, tenha em mãos:</h3>
        <p>- Empresa: razão social, nome fantasia, CNPJ (ou CPF), celular e e-mail.</p>
        <p>- Responsável: nome completo, apelido e celular.</p>
        <p>- Usuário: o nome de acesso e a senha que você vai usar.</p>

        <h3>1º Passo: entrar com a senha-master.</h3>
        <p>- Na Home, feche a janela de checagem e espere o aviso de sistema inoperante fechar.</p>
        <p>- Clique numa área vazia da página e aperte Shift + Delete (ou Shift + Backspace).</p>
        <p>- Digite a senha-master e aperte Enter. São 3 tentativas.</p>

        <h3>2º Passo: abrir a Instalação.</h3>
        <p>- Abra o menu e escolha Instalação.</p>

        <h3>3º Passo: Empresa.</h3>
        <p>- Preencha os campos. Os marcados com * são obrigatórios.</p>
        <p>- Clique em Enviar e depois em Continuar.</p>

        <h3>4º Passo: Responsável (tela Cadastro).</h3>
        <p>- O CPF pode ficar vazio se for o mesmo da empresa.</p>
        <p>- Clique em Enviar e depois em Continuar.</p>

        <h3>5º Passo: Usuário Administrador.</h3>
        <p>- Nome de acesso: ao menos 3 caracteres.</p>
        <p>- Senha: ao menos 6 caracteres, digitada duas vezes.</p>
        <p>- PIN: opcional, ao menos 4 caracteres.</p>
        <p>- Clique em Enviar e depois em Concluir.</p>

        <h3>Pronto.</h3>
        <p>
          Ao Concluir, o sistema volta para a Home e encerra a senha-master. Ali
          fica somente o acesso pelo Login; os módulos abrem depois de entrar.
          No Login, escolha a empresa e use o nome de acesso e a senha (ou o PIN)
          que você criou.
        </p>

        <h3>Atenção:</h3>
        <p>- Continuar só acende depois de Enviar.</p>
        <p>- Depois de enviada, a tela fica travada. Para corrigir, clique em Alterar e envie de novo.</p>
        <p>- Voltar descarta o que não foi enviado. Na primeira tela, Voltar também sai da senha-master.</p>
        <p>- O que já foi enviado fica gravado: se parar no meio, é só continuar depois.</p>
        <p>- Apertar F5 ou digitar o endereço encerra a senha-master: entre de novo.</p>
        <p>- A senha-master vale por 1 hora.</p>
        <p>- Se aparecer "Não foi possível falar com o servidor", verifique se o servidor está ligado.</p>

        <CardHlpFooter1
          label=" HELP PÁGINA -> INSTALAÇÃO."
          texto="Para voltar, feche esta janela."
          onclosesair={onclosesair}
        />
      </form>
    </CardModalTextoColumn>
  </CardModalCenter>
);
