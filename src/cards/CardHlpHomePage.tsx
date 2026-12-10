
import { CardModalCenter } from '../modal/CardModalCenter';
import { CardModalAround } from '../modal/CardModalAround';

import { ContentCardImgPnl } from './ContentCardImgPnl';

import { CardModalTextoColumn } from '../modal/CardModalTextoColumn';

import { CardHlpFooter1 } from './CardHlpFooter1';


interface PropsCardHlpHomePage {
  heightpnl?: string;
  widthpnl?: string;
  imgpnl?: string;
  titlepnl?: string;
  onClickpnl?: () => void;
  onclosesair?: () => void;
}

export const CardHlpHomePage = ({
  heightpnl,
  widthpnl,
  imgpnl,
  titlepnl,
  onClickpnl,
  onclosesair,
}: PropsCardHlpHomePage) => {
  return (
    <CardModalCenter>
      <CardModalAround>
        <ContentCardImgPnl
          heightpnl={heightpnl}
          widthpnl={widthpnl}
          imgpnl={imgpnl}
          titlepnl={titlepnl}
          onClickpnl={onClickpnl}
        />
      </CardModalAround>

      <CardModalTextoColumn>
        <form onSubmit={(e) => e.preventDefault()}>
        <h2>Síntese do Sistema.</h2>
        <p>
          O acesso é permitido somente a quem está cadastrado, conforme o setor
          e a função na área de trabalho. Para obter seu acesso, procure a
          Administração.
        </p>
        <h3>Acesso para a Instalação.</h3>
        <p>
          Esta não é a página do login geral: aqui a entrada é somente para
          fazer a instalação do sistema, com a senha-master.
        </p>
        <p>1. Clique numa área vazia da página e aperte Shift + Delete (ou Shift + Backspace).</p>
        <p>2. Digite a senha-master e aperte Enter. São 3 tentativas.</p>
        <p>3. Abra o menu e escolha Instalação.</p>
        <h3>Sistema ainda não instalado.</h3>
        <p>O passo a passo completo está no menu, em Como instalar.</p>
        <br />
        <CardHlpFooter1 
          label=" HELP PÁGINA -> HOME."
          texto="Para voltar, feche esta janela."
          onclosesair={onclosesair}
        />
        <br />
        </form>
      </CardModalTextoColumn>
    </CardModalCenter>
  );
};
