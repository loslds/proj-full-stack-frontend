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
          etc.
        </p>
        <p>
          Porem nesse caso ela cadastrará os dados de: documentos... telefones...  
          emails... nas Tabelas Receptivas, sendo: Tabela Doc "informações de 
          Documentos", Tabela Emails "informações de Emails", Tabela Fones "informações 
          de Telefones". Essas tabelas são Receptivas. 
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
          <p>
            &emsp;&emsp; - Segue abaixo os conteúdos deste Modulo "CONFIG".
          </p>

          <h3>Conteúdo.</h3>
          <p>
            &emsp;&emsp; - Em seu "MENU", desenvolvido de maneira a mostrar o conteudo de cada 
            Tabela criada dentro do Database, com efeito em produzir sua visibilidade.
            Para conseguir ter um controle geral e com facilidade de acesso, foi criado 
            maneiras que deverão serem selecionada a Tabela em evidência dentro de um 
            dropdown "Tabelas do Sistema".
          </p>
            
          <label> 1 - PASSO "MENU"</label>
          <p>
            &emsp;&emsp;&emsp;Em "Menu", ao clicar sobre ele, logo abrirá um Lista de itens: 
            " Tabela dp SIstema ", " nome da tabela selecionada ", " Refrescar ", 
            " Operações ", " Utilitários ", " Ferramentas ", " Status ", " Help Página ". 
            onde poderá navegar sobre eles quando liberados para executar.
          </p>

          <label> 2 - PASSO "TABELA DO SISTEMA"</label>
          <p>
            &emsp;&emsp;&emsp; - Clicando sobre este item, aparecerá uma lista com os nomes 
            das tabelas que o Sistema tem a sua disposição, para que possa selecionar. 
            Ao clicar sobre o nome da tabela, irá liberar o item abaixo com o nome da tabela 
            selecionada. Para que o Sistema evolua com sua seleção, isso significa que voce 
            estará trabalhando com a escolha da tabela, e ao mesmo tempo irá liberar os itens : 
            " Refrescar ", " Operações ", " Utilitários ", " Ferramentas ". Estes itens estarão 
            relacionados com a Tabela em execução.
          </p>
          <label> 3 - PASSO "Trabalhando com a Tabela"</label>
          <p>
            &emsp;&emsp;OBSERVAÇÃO:
          </p>
          <p>
            &emsp;&emsp;&emsp; - Se ao clicar sobres um nome da tabela "SEM REGISTROS", 
            Se não tiver nenhum registro, o Sistema irá abrir uma tela anunciando o Fato. 
            E voce deverá fechar a janela de aviso, e usar uma ferramenta para poder inserir um 
            ou mais registros. O item do menu " Operações " estará desabilitado até que esta 
            tabela tenha registros.  
          </p>
          <p>
            &emsp;&emsp;&emsp; - Se ao clicar sobres um nome da tabela e ela tiver registros, 
            o Sistema irá liberar uma lista de Operações que voce poderá executar através do 
            conteúdo de uma lista de itens. Esta lista de itens, contem 5 opções: " Visualizar "
            , " Incluir ", " Alterar ", " Excluir ", " Listar ".
          </p>
          <label> 4 - PASSO "Trabalhando com operações em Tabela"</label>
          <p>
            &emsp;&emsp;<span><h3> 1 Item - "VISUALIZAR"</h3></span>
          </p>
          <p>
            &emsp;&emsp;&emsp; - Apenas este item estará liberado para você utilizar, então o sistema 
            irá abrir um novo "MENU" ao lado direito com opção de escolha para ter uma tela de visualização 
            dos registros da tabela selecionada, sendo que terá as opções de "DEFAULT", "LISTA", 
            "DETALHES" e "FILTROS".
          </p>
          <p>
            &emsp;&emsp;&emsp;&emsp;<span><h3> 1 Item - "VISUALIZAR", SUB-ITEM  1- "DEFAULT"</h3></span>
          </p>
          <p>
            &emsp;&emsp;&emsp; - Ao clicar sobre este item, o sistema irá abrir uma tela de visualização 
            dos registros da tabela selecionada, dentro de um GRID, ou seja, uma listagem simples "identificador, 
            nome ". E poderá navegar entre eles, usando as setas de navegação, ou clicando sobre o registro desejado. 
          </p>
          <p>
            &emsp;&emsp;&emsp; - Ao clicar sobre um registro o sistema saberá que voce quer algo mais, 
            usar esse registro para outra operação, então o sistema liberará no Menu os demais itens, 
            permitindo que voce possa usar o item "ALTERAR" OU "EXCLUIR" o registro selecionado.
          </p>
          <p>
            &emsp;&emsp;&emsp; - Se ao clicar em "ALTERAR", o sistema entende que voce quer mudar 
            alguma informação , então ele apresentaá uma tela com os dados editados contido no registro 
            e então nesta tela fará as modificações necessárias e só surtira efeito se voce clicar no botão 
            "SALVAR" para que o sistema grave as alterações ou "CANCELAR" para descartar as mudanças.
          </p>

          <p>
            &emsp;&emsp;&emsp; - Se ao clicar em "EXCLUIR", o sistema entende que voce quer apagar o 
            registro selecionado, então ele apresentará uma tela com todos dados contido no registro 
            e então nesta tela irá perguntar se voce quer realmente excluir o registro, e só surtira 
            efeito se voce clicar no botão "EXCLUIR" para que o sistema apague o registro ou 
            "CANCELAR" para descartar a exclusão.
          </p>
          <p>
            &emsp;&emsp;&emsp;&emsp;<span><h4> 1 Item - "VISUALIZAR", SUB-ITEM - 2- "LISTA"</h4></span>
          </p>
          <p>  
            &emsp;&emsp;&emsp; - Se ao clicar em "LISTA", voce poderá visualizar os registros da tabela 
            selecionada, conforme a escolha dos campos que escolher, e será apresentado no GRID a forma 
            que solicitou. Então podera navegar naquela lista e terá as mesmas opções de AUTERAÇÂO e EXCLUSÂO 
            caso selecione um registro, como tambem poder "IMPRIMIR" como Arquivo e enviar para uma impressora 
            ou Salvar em seu Terminal.
          </p>
          <p>
            &emsp;&emsp;&emsp;&emsp;<span><h4> 1 Item - "VISUALIZAR", SUB-ITEM - 3- "DETALHES"</h4></span>
          </p>
          <p>  
            &emsp;&emsp;&emsp; - Se ao clicar em "DETALHES", O Sistema entende que voce quer uma lista para 
            servir de auditoria, sendo assim, ele produzirá uma lista com todos os campos da tabela selecionada, 
            para que voce tambem possa "IMPRIMIR" a lista ou Arquivo e enviar para uma impressora 
            ou Salvar em seu Terminal.
          </p>
          <p>
            &emsp;&emsp;&emsp;&emsp;<span><h4> 1 Item - "VISUALIZAR", SUB-ITEM - 4- "FILTRAR"</h4></span>
          </p>
          <p>
            &emsp;&emsp;&emsp; - Se ao clicar em "FILTRAR", O Sistema entende que voce quer uma lista para personalizada, 
            sendo assim, ele produzirá uma lista com todos os campos da tabela selecionada, para que voce possa escolher 
            os campos que deseja visualizar e colocar no GRID, e então poderá "IMPRIMIR" a lista ou Arquivo e enviar para 
            uma impressora.    
          </p>

          <h2>Qualificação de MASTER</h2>
          <p>
            &emsp;&emsp; - O ADMINISTRADOR ou aquele que tiver Acesso a Senha MASTER, 
            deverá ser um usuário que tenha conhecimento de todos os Setores, 
            e que tenha a confiança da Empresa, para poder ter acesso a todos os Modulos do Sistema.
          </p>

          <h3>Observação:</h3>
          <p>
            <label>&emsp;&emsp;&emsp; - AQUELE QUE PODERÁ RECEBER O ACESSO A SENHA DE ACESSO MASTER.</label>
            </p>
          <p>
            <label>&emsp;&emsp;&emsp; - Terá acesso a todos os Módulos, todos procedimentos.</label>
          </p>
          <p>
            <label>&emsp;&emsp;&emsp; - Terá ACESSO GLOBAL no Sistema.</label>
          </p>  
          <p>&emsp;&emsp;&emsp; - O qual da o direito de acessar todos os Setores."ACESSO VIP". 
            Mais será usado nos casos em que o Usuário em processo tiver qualquer problema em não "TER AUTORIZAÇÃO" 
            para prosseguir com o processo do momento.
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
