import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {
  // export interface DefaultTheme {
    name : string;
    colors : {
      primary : string;
      secundary : string;
      textColor : string;
      backgroundColor : string;
      backgroundColorAlt: string;
      borderColor: string;
      hoverColor: string;
      headerBackground: string;
      stepPending: string;
      stepDone: string;
      stepText: string;
      scrimColor: string; // fundo que cobre a página enquanto o menu lateral está aberto
    }
  } 
}