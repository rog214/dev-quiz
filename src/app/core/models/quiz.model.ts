import { Dificuldade } from "../enums/dificuldade.enum";
import { Linguagem } from "../enums/linguagem.enum";

export type ProvedorIa = 'gemini' | 'openai' | 'claude';

export interface ConfiguracoesQuiz {
  chaveApi: string;
  provedor: ProvedorIa;
  linguagem: Linguagem;
  dificuldade: Dificuldade;
  quantidadeQuestoes: number;
  modoDemo: boolean;
}

export interface Questao {
  pergunta: string;
  opcoes: string[];
  indiceCorreto: number;
  explicacao: string;
}

export interface ResultadoQuiz {
  pontuacao: number;
  questoes: Questao[];
  respostasUsuario: number[];
}
