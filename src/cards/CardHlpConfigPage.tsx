import * as M from '../modal/stylesModal';
import { CardModalCenter } from '../modal/CardModalCenter';
import { CardModalAround } from '../modal/CardModalAround';
import { CardModalTextoColumn } from '../modal/CardModalTextoColumn';
import { CardHlpFooter1 } from './CardHlpFooter1';

interface PropsCardHlpConfigPage {
  imgcardpage?: string;
  pminheight?: string;
  pwidth?: string;
  onclosesair?: () => void;
}
export const CardHlpConfigPage = ({
  imgcardpage,
  onclosesair,
}: PropsCardHlpConfigPage) => {
  return (
    <CardModalCenter>
      <CardModalAround>
        <M.ContainerModalImg
          $pminheight={'110px'}
          $pwidth={'110px'}
          $img={imgcardpage}
        />
      </CardModalAround>
      
      <CardModalTextoColumn>
        <h2>Sintase do Config.</h2>
        <p>
          &emsp;&emsp;&emsp; Estamos dentro do Acesso aos Cadastros das Tabela do Banco 
          de Dados que servem o Sistema.
        </p>
        <p>
          &emsp;&emsp;&emsp; - Aqui poderemos usufluir do acesso em todas as tabelas que 
          o sistema tem a sua disposição.
        </p>
        <p>
          &emsp;&emsp;&emsp; - Somente os Usuários com atribuições validas poderão 
          acessar os Tabelas e seus registroa, como também poderão visualizar, Imprimir, 
          incluir, alterar, escluir Registros com sua Identidade válida para o trabalho.
        </p>
        <label>Obs.: Temos 3(treis) tipos de Tabelas:</label>
        
        <h3>Tabela Directiva </h3>
        <p>
          &emsp; São aquelas que serve para Direcionar apenas um Registro para cada 
          Tabela Receptiva.
        </p>
        <p>
          &emsp; Sendo assim um outro registro identico não podera utilizar uma mesma   
          Direção.
        </p>

        <h3>Tabela Receptiva </h3>
        <p>
          &emsp; São aquelas que utilizam um identificador Diretivo para poder se 
          associar seus dados direcionados da Tabela Directiva.</p>
        <p>
          &emsp; Exemplo: Ao Cadastrar uma Empresa em Tabela Empresa, precisará   
          selecionar um directivo da Tabela Pessoa, (Pessoa Juridica ou Física), e assim 
          se associa ao registro determinado com o registro Directivo selecionado.
        </p>
        <p>
          &emsp; ATENÇÃO: Não poderá cadastrar a mesma empresa com outro directivo.
        </p>

        <h3>Tabela Transceptiva </h3>
        <p>
          &emsp; São aquelas que utilizam um identificadores Tabelas Diretivos, Tabelas 
          Receptivos para poder Transcepter, associando seus dados, direcionados das 
          Tabela Directiva, Tabelas Receptivos para si ou outra Tabela Transceptiva. 
        </p>
        <p>
          &emsp; Exemplo de Tabela Transceptiva: para concluir o cadastro da Empresa,    
          deverá cadastrar seu dados na Tabela Cadastros, esta Transceptiva, irá coletar 
          os dados da empresa, como: Enderêço,... documento... telefones... emails... 
          (etc.).
        </p>
        <p>
          Porem nesse caso ela cadastrará os dados de: documentos... telefones...  
          emails... nas Tabelas Receptivas, sendo: Tabela Doc (informações de 
          Documentos), Tabela Emails (informações de Emails), Tabela Fones (informações 
          de Telefones). Essas tabelas são Receptivas. 
        </p>
        <p>
          &emsp; Isso significa que terão um registro unico de cada registro da Tabela 
          Transceptiva, não haverá outro para que possa ter informações em conflito.
        </p>

        <h3>Como utilizar o Config.</h3>
            <p>
              &emsp;&emsp; - Este foi elaborado para suprimir e automatizar todos os serviços que 
              se prestam, usando todas as Informações guardadas nos Bancos de Dados do Sistema, 
              com o objetivo de facilitar, o acesso as informações que estiverem sido informadas 
              durante a evolução do Acesso ao Sistema, facilitando o desenvolvimento do produto 
              que foi elabodo.
            </p>
            <p>
              &emsp;&emsp; - Sua execução, tráz a eficiência para controlar a
              elaboração do Sistema, diante dos processos de execução.
            </p>
    
            <p>
              &emsp;&emsp; - O objetivo foi criado para ser correspondido de acôrdo com uma
              logistíca, a qual tem que ser alimentado pelas informações, durante
              o processo de sua execução.
            </p>
    
            <p>
              &emsp;&emsp; - A lógistica elaborada, necessita que as informações
              sejam determinadas durante o desenvolvimento e é apresentada pelo
              sistema on-line, trabalhando em Rede Intranet e podendo ser colocada
              tambem em Rede "Intranet", nestes modos, consulte o fabricante do
              Sistema para poder lhe ajudar, a saber o que é necessário para
              que isto ocorra.
            </p>
    
            <p>&emsp;&emsp; - Segue abaixo os conteúdos deste Modulo "CONFIG".</p>

            <h3>Conteúdo.</h3>

            <p>
              &emsp;&emsp; - Em seu "MENU", desenvolvido de maneira a mostrar o conteudo de cada 
              Tabela criada dentro do Database, com efeito em produzir sua visibilidade.
              Para conseguir ter um controle geral e com facilidade de acesso, foi criado 
              maneiras que deverão serem selecionada a Tabela em evidência dentro de um 
              dropdown [Tabelas do Sistema].
            </p>
            
            <label> 1 - PASSO</label>

            <p>
              &emsp;&emsp;&emsp;Em "Menu", ao clicar sobre ele, logo abrirá um Lista com os Nomes das Tabelas que o Sistema 
              necessita para guardar as informações conforme sua finalidade.
            </p>

            <label> 2 - PASSO</label>

            <p>
              &emsp;&emsp;&emsp; - Após selecionado, clicando sobre o nome da tabela, irá liberar o item abaixo com 
              o nome da tabela selecionada, para que o Sistema evolua com sua seleção, isso significa que voce estará trabalhando 
              com a tabela em evidência, e abaixo do Nome da Tabela escolhida, liberara a você o uso do item abaixo [Ações],everá 
              clicar sobre ele para aceitar que seja colocado em evidência seus dados para o serviço. 
            </p>

            <label> 3 - PASSO</label>

            
              &emsp;&emsp;&emsp; - Assim que você aceitar a Tabela para ter o serviço do Sistema, 
              abrirá na sua direita os botões de Execução Operacional e de utilidades.
            </p>
           

            <h3>Qualificação de ADMINISTRADOR ou MASTER</h3>

            <p>
              &emsp;&emsp; - O ADMINISTRADOR ou aquele que tiver Acesso a Senha MASTER, 
              deverá ser um usuário que tenha conhecimento de todos os Setores, 
              e que tenha a confiança da Empresa, para poder ter acesso a todos os Modulos do Sistema.
            </p>

            <label>Observação:</label>

            <p>
              &emsp;&emsp;&emsp; - AQUELE QUE PODERÁ RECEBER O ACESSO A SENHA DE ACESSO MASTER.
              &emsp;&emsp;&emsp; - Terá acesso a todos os Módulos, todos procedimentos.
              &emsp;&emsp;&emsp; - Terá ACESSO GLOBAL no Sistema, o qual da o direito de 
              acessar todos os Setores.(ACESSO VIP). Mais será usado nos casos em que o Usuário 
              em processo tiver qualquer problema em não "TER AUTORIZAÇÃO" para prosseguir com o 
              processo do momento.
            </p>
        <CardHlpFooter1
          label="PÁGINA-> CONFIG."
          texto="Trabalhos no Modulo Config."
          onclosesair={onclosesair}
        />
        <br />
      </CardModalTextoColumn>
    </CardModalCenter>
  );
};
