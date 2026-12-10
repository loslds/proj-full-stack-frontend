
// C:\repository\proj-full-stack-frontend\src\cards\CardCheckingSystema.tsx
import React from "react";
import * as Sy from './stylesSys';
import { ThemeProvider } from "styled-components";
import light from "../themes/light"; // ajuste o caminho se necessário
import { ContentSysMainItens } from "./ContentSysMainItens"
import { CardHlpFooter1 } from "./CardHlpFooter1";
interface PropsCardCheckingSystema {
  messages: string[];
  systemOk: boolean | null; 
  onClose?: () => void;
}
export const CardCheckingSystema: React.FC<PropsCardCheckingSystema> = ({
  messages,
  systemOk,
  onClose,
  }) => {
  return (
    <ThemeProvider theme={light}>
      <ContentSysMainItens>
        {messages.map((m: string, i: number) => (
          <Sy.DivMessageLine key={i}>{m}</Sy.DivMessageLine>
        ))}
        {systemOk === true && (
          <Sy.DivStatus $success>
          ✅ Sistema pronto, checado...
        </Sy.DivStatus>
        )}
        {systemOk === false && (
          <Sy.DivStatus>
            ❌ Verificação falhou. Entre em contato com o administrador.
          </Sy.DivStatus>
        )}
        {systemOk === null && (
          <Sy.DivStatus>
            ⏳ Em progresso...
          </Sy.DivStatus>
        )}
        <CardHlpFooter1 
          onclosesair={onClose}
          label="ROTINA → INICIAL → HOME"
          texto={
            systemOk === false
              ? "A verificação falhou. click na imagem abaixo ou aqui >"
              : systemOk === true
                ? "Verificação concluída. Click na imagem abaixo ou aqui >"
                : "Para sair, aguarde a conclusão da verificação..."
          }  
        />
        {systemOk === null && (
         <Sy.DivStatus>
          ⚠️ Para sair, aguarde a conclusão da verificação..
        </Sy.DivStatus> 
        )}
      </ContentSysMainItens>
    </ThemeProvider>
  );
};

