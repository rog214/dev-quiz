import { Questao } from '../models/quiz.model';

export const QUESTOES_DEMO_CSHARP: Questao[] = [
  {
    pergunta:
      'Qual será a saída no console ao executar o código C# abaixo envolvendo execução adiada (Deferred Execution) no LINQ?\n\n```csharp\nvar numeros = new List<int> { 1, 2, 3 };\nvar pares = numeros.Where(n => n % 2 == 0);\n\nnumeros.Add(4);\nnumeros.Add(6);\n\nConsole.WriteLine(pares.Count());\n```\n',
    opcoes: ['1', '3', '2', 'Erro em tempo de execução (InvalidOperationException)'],
    indiceCorreto: 1,
    explicacao:
      'O método Where do LINQ utiliza execução adiada (deferred execution). A consulta não é avaliada na declaração, mas somente quando iterada por pares.Count(). Nesse momento, a lista já contém { 1, 2, 3, 4, 6 }, resultando em 3 números pares (2, 4 e 6).'
  },
  {
    pergunta:
      'Sobre os ciclos de vida de Injeção de Dependência no ASP.NET Core, o que acontece ao injetar um serviço registrado como Scoped (ex: DbContext) dentro de um serviço Singleton?\n\n```csharp\nbuilder.Services.AddScoped<AppDbContext>();\nbuilder.Services.AddSingleton<RelatorioService>();\n```\n',
    opcoes: [
      'O ASP.NET Core cria automaticamente um novo escopo a cada chamada de método no Singleton.',
      'Ocorre uma Captive Dependency e o container lança InvalidOperationException em ambiente de desenvolvimento (ValidateScopes).',
      'O serviço Scoped é promovido silenciosamente para Transient para evitar vazamento de memória.',
      'O código falha na compilação porque o compilador C# impede a injeção de tipos Scoped em Singletons.'
    ],
    indiceCorreto: 1,
    explicacao:
      'Injetar um serviço Scoped em um Singleton gera uma Captive Dependency (dependência cativa): o serviço Scoped ficaria vivo por toda a aplicação. Por padrão no ambiente Development, o ASP.NET Core ativa ValidateScopes e lança InvalidOperationException ao construir o provedor.'
  },
  {
    pergunta:
      'Qual será a saída do código abaixo usando records e expressões "with" no C# moderno?\n\n```csharp\npublic record Usuario(string Nome, int Idade);\n\nvar u1 = new Usuario("Ana", 28);\nvar u2 = u1 with { Idade = 28 };\n\nConsole.WriteLine($"{u1 == u2} | {ReferenceEquals(u1, u2)}");\n```\n',
    opcoes: [
      'False | False',
      'True | True',
      'True | False',
      'False | True'
    ],
    indiceCorreto: 2,
    explicacao:
      'Records em C# implementam igualdade por valor (value-based equality), portanto u1 == u2 é True porque ambos possuem os mesmos valores ("Ana", 28). Porém, a expressão "with" cria uma nova instância clonada na memória, logo ReferenceEquals(u1, u2) retorna False.'
  },
  {
    pergunta:
      'Analise a captura de variável (closure) dentro do laço for abaixo. O que será impresso no console?\n\n```csharp\nvar acoes = new List<Action>();\n\nfor (int i = 0; i < 3; i++)\n{\n    acoes.Add(() => Console.Write(i));\n}\n\nforeach (var acao in acoes)\n{\n    acao();\n}\n```\n',
    opcoes: ['012', '333', '222', '0123'],
    indiceCorreto: 1,
    explicacao:
      'Em um laço for, a variável de controle i é compartilhada entre todas as iterações. Todas as lambdas capturam a mesma referência para i, cujo valor final após o término do laço é 3. Ao executar as ações posteriormente, todas imprimem 3, resultando em 333.'
  },
  {
    pergunta:
      'Em relação à concorrência assíncrona em C#, qual é o tempo aproximado de execução do código abaixo?\n\n```csharp\nvar t1 = Task.Delay(1000);\nvar t2 = Task.Delay(1000);\nvar t3 = Task.Delay(1000);\n\nawait Task.WhenAll(t1, t2, t3);\n```\n',
    opcoes: [
      'Aproximadamente 3 segundos, pois as Tasks só iniciam quando Task.WhenAll é aguardado.',
      'Aproximadamente 1 segundo, pois as três Tasks já foram iniciadas e executam em paralelo.',
      '0 segundos, porque Task.Delay não bloqueia a thread principal.',
      'Lança TaskCanceledException porque nenhuma CancellationToken foi fornecida.'
    ],
    indiceCorreto: 1,
    explicacao:
      'Task.Delay retorna uma Task já iniciada (hot task). Como t1, t2 e t3 são criadas antes do await, os três temporizadores rodam concorrentemente, e Task.WhenAll conclui assim que todas terminarem — em aproximadamente 1 segundo.'
  }
];
