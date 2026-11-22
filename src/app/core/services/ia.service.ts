import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ConfiguracoesQuizService } from './configuracoes-quiz.service';
import { Questao } from '../models/quiz.model';
import { Observable, delay, map, of } from 'rxjs';
import { construirPromptQuiz } from '../constants/prompts.constants';
import { QUESTOES_DEMO_CSHARP } from '../constants/demo-questoes.constants';

@Injectable({
  providedIn: 'root',
})
export class IaService {
  private http = inject(HttpClient);
  private configService = inject(ConfiguracoesQuizService);

  gerarQuiz(): Observable<Questao[]> {
    const config = this.configService.obterConfigAtual();

    if (config.modoDemo) {
      return of(QUESTOES_DEMO_CSHARP).pipe(delay(900));
    }

    let langCode = config.linguagem.toLowerCase();
    if (langCode === 'c#') langCode = 'csharp';
    if (langCode === 'angular' || langCode.includes('typescript')) {
      langCode = 'typescript';
    }

    const prompt = construirPromptQuiz(
      config.linguagem,
      config.dificuldade,
      config.quantidadeQuestoes,
      langCode
    );

    if (config.provedor === 'gemini') {
      return this.gerarQuizGemini(prompt, config.chaveApi);
    }

    if (config.provedor === 'claude') {
      return this.gerarQuizClaude(prompt, config.chaveApi);
    }

    return this.gerarQuizOpenAI(prompt, config.chaveApi);
  }

  private extrairJson(texto: string): { questoes: Questao[] } {
    const limpo = texto
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const inicio = limpo.indexOf('{');
    const fim = limpo.lastIndexOf('}');
    const jsonStr =
      inicio !== -1 && fim !== -1 ? limpo.slice(inicio, fim + 1) : limpo;

    return JSON.parse(jsonStr);
  }

  private gerarQuizGemini(
    prompt: string,
    apiKey: string
  ): Observable<Questao[]> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    };

    return this.http.post<any>(url, body).pipe(
      map((response) => {
        const textResponse = response.candidates[0].content.parts[0].text;
        return this.extrairJson(textResponse).questoes;
      })
    );
  }

  private gerarQuizOpenAI(
    prompt: string,
    apiKey: string
  ): Observable<Questao[]> {
    const url = `https://api.openai.com/v1/chat/completions`;
    const body = {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
    };
    const headers = {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    };

    return this.http.post<any>(url, body, { headers }).pipe(
      map((response) => {
        const content = response.choices[0].message.content;
        return this.extrairJson(content).questoes;
      })
    );
  }

  private gerarQuizClaude(
    prompt: string,
    apiKey: string
  ): Observable<Questao[]> {
    const url = `https://api.anthropic.com/v1/messages`;
    const body = {
      model: 'claude-sonnet-5-5',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    };
    const headers = {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
      'Content-Type': 'application/json',
    };

    return this.http.post<any>(url, body, { headers }).pipe(
      map((response) => {
        const blocoTexto = response.content.find((c: any) => c.type === 'text');
        return this.extrairJson(blocoTexto?.text ?? '').questoes;
      })
    );
  }
}
